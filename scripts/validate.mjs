import { createHash } from "node:crypto";
import { access, lstat, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import Ajv2020 from "ajv/dist/2020.js";
import { transferIssues, transferCapabilities, transferManifestIssues, publicTransferSensitivePaths } from './transfer-contract.mjs';
import { MARKET_DRAFT_PATH, MARKET_FEED_PATH, marketFeedIssues, renderDraft } from "./market-feed.mjs";
import { MARKET_PROFILES_PATH, marketProfileIssues } from "./market-profiles.mjs";

import {
  canonicalizeJson,
  forbiddenContractKeyPattern,
  forbiddenContractValuePattern,
  isIso8601UtcDateTime,
  sha256CanonicalJson
} from "./marketplace-contract.mjs";

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

const schemaFiles = {
  transfer: "schemas/transfer-package.schema.json",
  macro: "schemas/macro-package.schema.json",
  buttonProfile: "schemas/button-profile.schema.json",
  layout: "schemas/layout-template.schema.json",
  manifest: "schemas/marketplace-manifest.schema.json",
  catalog: "schemas/marketplace-catalog.schema.json",
  marketFeed: "schemas/market-feed.schema.json",
  marketProfiles: "schemas/market-profiles.schema.json"
};

const contentDirectories = ["macros", "profiles", "layouts", "catalog", "examples"];
const forbiddenContentExtensions = new Set([
  ".app",
  ".bin",
  ".command",
  ".dylib",
  ".js",
  ".mjs",
  ".py",
  ".sh",
  ".so",
  ".ts"
]);
const allowedContentExtensions = new Set([".json", ".sayall", ".md"]);

function relativePath(filePath) {
  return path.relative(repositoryRoot, filePath).split(path.sep).join("/");
}

async function exists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function listFiles(relativeDirectory) {
  const absoluteDirectory = path.join(repositoryRoot, relativeDirectory);
  if (!(await exists(absoluteDirectory))) {
    return [];
  }

  const entries = await readdir(absoluteDirectory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const entryPath = path.join(absoluteDirectory, entry.name);
    if (entry.isSymbolicLink()) {
      errors.push(`${relativePath(entryPath)}: 内容目录不允许符号链接`);
    } else if (entry.isDirectory()) {
      files.push(...(await listFiles(relativePath(entryPath))));
    } else if (entry.isFile()) {
      files.push(entryPath);
    }
  }

  return files.sort();
}

async function loadJson(filePath) {
  try {
    const bytes = await readFile(filePath);
    if (path.extname(filePath) === ".sayall" && bytes.length > 4 * 1024 * 1024) throw new Error("文件超过 4 MiB");
    return JSON.parse(new TextDecoder("utf-8", {fatal:true}).decode(bytes));
  } catch (error) {
    errors.push(`${relativePath(filePath)}: JSON 解析失败：${error.message}`);
    return null;
  }
}

function formatAjvErrors(validationErrors = []) {
  return validationErrors
    .map((error) => `${error.instancePath || "/"} ${error.message}`)
    .join("；");
}

function scanSensitiveValues(value, filePath, jsonPath = "$") {
  if (Array.isArray(value)) {
    value.forEach((item, index) => scanSensitiveValues(item, filePath, `${jsonPath}[${index}]`));
    return;
  }

  if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      if (forbiddenContractKeyPattern.test(key)) {
        errors.push(`${relativePath(filePath)}: ${jsonPath}.${key} 使用了禁止的敏感字段名`);
      }
      scanSensitiveValues(child, filePath, `${jsonPath}.${key}`);
    }
    return;
  }

  if (typeof value === "string" && forbiddenContractValuePattern.test(value)) {
    errors.push(`${relativePath(filePath)}: ${jsonPath} 包含脚本、绝对路径、下载或网络地址特征`);
  }
}

function assertUnique(values, filePath, description) {
  const seen = new Set();
  for (const value of values) {
    if (seen.has(value)) {
      errors.push(`${relativePath(filePath)}: ${description} 重复：${value}`);
    }
    seen.add(value);
  }
}

function versionMatches(version, requirement) {
  const requiredParts = requirement.split(".");
  const versionParts = version.split(".");
  return requiredParts.every((part, index) => part === "x" || part === versionParts[index]);
}

function actualCapabilities(packageType, content) {
  if (['macro', 'buttonProfile'].includes(packageType)) return transferCapabilities(content);

  const capabilities = new Set();
  for (const binding of content.bindings) {
    if (binding.target.kind === "host" && ["mouseMoveUp", "mouseMoveDown", "mouseMoveLeft", "mouseMoveRight"].includes(binding.target.actionID)) {
      capabilities.add("mouseMove");
    } else {
      capabilities.add(binding.target.kind === "macro" ? "invokeMacro" : "builtInAction");
    }
  }
  return [...capabilities].sort();
}

function arraysEqual(left, right) {
  return left.length === right.length && left.every((item, index) => item === right[index]);
}

const ajv = new Ajv2020({ allErrors: true, strict: true });
ajv.addFormat("date-time", { type: "string", validate: isIso8601UtcDateTime });
const validators = {};
const loadedSchemas = {};

for (const [schemaType, schemaFile] of Object.entries(schemaFiles)) {
  const schemaPath = path.join(repositoryRoot, schemaFile);
  const schema = await loadJson(schemaPath);
  if (!schema) {
    continue;
  }
  if (!ajv.validateSchema(schema)) {
    errors.push(`${schemaFile}: Schema 本身无效：${formatAjvErrors(ajv.errors)}`);
    continue;
  }
  try {
    ajv.addSchema(schema);
    loadedSchemas[schemaType] = schema;
  } catch (error) {
    errors.push(`${schemaFile}: Schema 编译失败：${error.message}`);
  }
}
for (const [type, schema] of Object.entries(loadedSchemas)) {
  try { validators[type] = ajv.getSchema(schema.$id); }
  catch (error) { errors.push(`${type}: Schema 编译失败：${error.message}`); }
}

const macroFiles = [...(await listFiles("macros")), ...(await listFiles("examples/macros"))].filter(file => path.extname(file) === '.sayall');
const layoutFiles = [...(await listFiles("layouts")), ...(await listFiles("examples/layouts"))].filter(file => path.extname(file) === '.json');
const buttonProfileFiles = [...(await listFiles("profiles")), ...(await listFiles("examples/profiles"))].filter(file => path.extname(file) === '.sayall');
const manifestFiles = [...(await listFiles("catalog/manifests")), ...(await listFiles("examples/manifests"))].filter(file => path.extname(file) === '.json');
const catalogFiles = (await listFiles("examples/catalog")).filter(file => path.extname(file) === '.json');
const transferFiles = (await listFiles("examples/transfers")).filter(file => path.extname(file) === '.sayall');

const forbiddenProfileNamePattern = /(?:draft|xiaomi|2[-_.]?pro|rc003)/i;
for (const filePath of [...buttonProfileFiles, ...layoutFiles]) {
  if (forbiddenProfileNamePattern.test(path.basename(filePath))) {
    errors.push(`${relativePath(filePath)}: 键位方案文件名不得包含 Draft 或设备型号`);
  }
}

const marketFeedPath = path.join(repositoryRoot, MARKET_FEED_PATH);
const marketDraftPath = path.join(repositoryRoot, MARKET_DRAFT_PATH);

const classifiedJsonFiles = new Set(
  [...macroFiles, ...buttonProfileFiles, ...layoutFiles, ...manifestFiles, ...catalogFiles, ...transferFiles, marketFeedPath].map((filePath) =>
    path.resolve(filePath)
  )
);

const marketFeed = await loadJson(marketFeedPath);
if (marketFeed) {
  const validate = validators.marketFeed;
  if (!validate || !validate(marketFeed)) {
    errors.push(`${MARKET_FEED_PATH}: 不符合 marketFeed Schema：${formatAjvErrors(validate?.errors)}`);
  } else {
    errors.push(...marketFeedIssues(marketFeed).map((issue) => `${MARKET_FEED_PATH}: ${issue}`));
    const draft = await readFile(marketDraftPath, "utf8");
    try {
      if (renderDraft(draft, marketFeed) !== draft) {
        errors.push(`${MARKET_DRAFT_PATH}: 与 ${MARKET_FEED_PATH} 不一致，请运行 npm run sync:market`);
      }
    } catch (error) {
      errors.push(`${MARKET_DRAFT_PATH}: ${error.message}`);
    }
  }
}

const marketProfilesPath = path.join(repositoryRoot, MARKET_PROFILES_PATH);
const marketProfiles = await loadJson(marketProfilesPath);
if (marketProfiles) {
  const validate = validators.marketProfiles;
  if (!validate || !validate(marketProfiles)) {
    errors.push(`${MARKET_PROFILES_PATH}: 不符合 marketProfiles Schema：${formatAjvErrors(validate?.errors)}`);
  } else {
    errors.push(...marketProfileIssues(marketProfiles).map((issue) => `${MARKET_PROFILES_PATH}: ${issue}`));
    for (const [index, profile] of marketProfiles.profiles.entries()) {
      for (const [field, marker] of [
        ["sourceUrl", "/blob/main/"],
        ["imageUrl", "/main/"],
      ]) {
        if (typeof profile[field] !== "string") continue;
        const relative = profile[field].split(marker)[1];
        if (!relative || !(await exists(path.join(repositoryRoot, relative)))) {
          errors.push(`${MARKET_PROFILES_PATH}: profiles[${index}].${field} 指向的文件不存在`);
        }
      }
    }
  }
}

const macros = new Map();
const buttonProfiles = new Map();
const layouts = new Map();

for (const [schemaType, files, destination] of [
  ["macro", macroFiles, macros],
  ["buttonProfile", buttonProfileFiles, buttonProfiles],
  ["layout", layoutFiles, layouts]
]) {
  for (const filePath of files) {
    const content = await loadJson(filePath);
    if (!content) {
      continue;
    }
    if (schemaType === 'layout') scanSensitiveValues(content, filePath);

    const validate = validators[schemaType];
    if (!validate || !validate(content)) {
      errors.push(`${relativePath(filePath)}: 不符合 ${schemaType} Schema：${formatAjvErrors(validate?.errors)}`);
      continue;
    }

    const identifier =
      schemaType === "macro"
        ? content.packageID
        : schemaType === "buttonProfile"
          ? content.packageID
          : content.layoutID;
    const key = `${identifier}@${content.version}@${content.schemaVersion}`;
    if (destination.has(key)) {
      errors.push(`${relativePath(filePath)}: 内容身份与版本重复：${key}`);
    } else {
      destination.set(key, { content, filePath });
    }

    if (['macro', 'buttonProfile'].includes(schemaType)) {
      errors.push(...publicTransferSensitivePaths(content).map(p => `${relativePath(filePath)}: 敏感内容 ${p}`));
      if (content.exportPurpose !== 'share') errors.push(`${relativePath(filePath)}: 市场不接受个人备份`);
      errors.push(...transferIssues(content).map(e => `${relativePath(filePath)}: ${e}`));
      if (schemaType === 'buttonProfile') {
        const declaredPlatform = content.extensions?.['app.sayall:platform']?.platform;
        const fileName = path.basename(filePath);
        let expectedPlatforms = null;
        if (fileName.endsWith('-mac.sayall') || /-mac-v\d+\.\d+\.\d+\.sayall$/.test(fileName)) expectedPlatforms = ['macOS'];
        else if (fileName.endsWith('-windows.sayall') || /-windows-v\d+\.\d+\.\d+\.sayall$/.test(fileName)) expectedPlatforms = ['Windows', 'windows'];
        if (expectedPlatforms && !expectedPlatforms.includes(declaredPlatform)) {
          errors.push(`${relativePath(filePath)}: 文件名平台与扩展平台不一致`);
        }
      }
    } else {
      assertUnique(
        content.bindings.map((binding) => `${binding.controlID}:${binding.gesture}`),
        filePath,
        "controlID 与 gesture 组合"
      );
    }
  }
}

for (const { content: bindingCollection, filePath } of layouts.values()) {
  for (const binding of bindingCollection.bindings) {
    if (binding.target.kind !== "macro") {
      continue;
    }
    const contentIsDraftExample = relativePath(filePath).startsWith("examples/");
    const candidates = [...macros.values()].filter(
      ({ content: macro, filePath: macroPath }) =>
        macro.packageID === binding.target.macroID &&
        versionMatches(macro.version, binding.target.versionRequirement) &&
        (contentIsDraftExample || !relativePath(macroPath).startsWith("examples/"))
    );
    if (candidates.length === 0) {
      errors.push(
        `${relativePath(filePath)}: 宏引用无法解析：${binding.target.macroID}@${binding.target.versionRequirement}`
      );
    }
  }
}

for (const filePath of transferFiles) {
  const p = await loadJson(filePath);
  if (!p) continue;
  if (!validators.transfer(p)) { errors.push(`${relativePath(filePath)}: ${formatAjvErrors(validators.transfer.errors)}`); continue; }
  if (p.exportPurpose !== 'share') errors.push(`${relativePath(filePath)}: 公开示例不允许个人备份`);
  errors.push(...publicTransferSensitivePaths(p).map(e => `${relativePath(filePath)}: 敏感内容 ${e}`));
  errors.push(...transferIssues(p).map(e => `${relativePath(filePath)}: ${e}`));
}

for (const filePath of manifestFiles) {
  const manifest = await loadJson(filePath);
  if (!manifest) {
    continue;
  }
  scanSensitiveValues(manifest, filePath);

  const validate = validators.manifest;
  if (!validate || !validate(manifest)) {
    errors.push(`${relativePath(filePath)}: 不符合 manifest Schema：${formatAjvErrors(validate?.errors)}`);
    continue;
  }

  const contentPath = path.resolve(repositoryRoot, manifest.contentPath);
  if (!contentPath.startsWith(`${repositoryRoot}${path.sep}`) || !(await exists(contentPath))) {
    errors.push(`${relativePath(filePath)}: contentPath 不存在或越出仓库：${manifest.contentPath}`);
    continue;
  }

  const contentBytes = await readFile(contentPath);
  const actualDigest = `sha256:${createHash("sha256").update(contentBytes).digest("hex")}`;
  if (manifest.contentDigest !== actualDigest) {
    errors.push(`${relativePath(filePath)}: contentDigest 与 ${manifest.contentPath} 不一致`);
  }

  const content = await loadJson(contentPath);
  if (!content) {
    continue;
  }
  const contentValidator = validators[manifest.packageType];
  if (!contentValidator || !contentValidator(content)) {
    errors.push(
      `${relativePath(filePath)}: contentPath 目标不符合 ${manifest.packageType} Schema：${formatAjvErrors(contentValidator?.errors)}`
    );
    continue;
  }

  const expectedPathPrefixes = {
    macro: ["macros/", "examples/macros/"],
    buttonProfile: ["profiles/", "examples/profiles/"],
    layout: ["layouts/", "examples/layouts/"]
  };
  const expectedPathPrefix = expectedPathPrefixes[manifest.packageType];
  if (!expectedPathPrefix.some((prefix) => manifest.contentPath.startsWith(prefix))) {
    errors.push(`${relativePath(filePath)}: packageType 与 contentPath 目录不一致`);
  }

  const contentID =
    manifest.packageType === "macro"
      ? content.packageID
      : manifest.packageType === "buttonProfile"
        ? content.packageID
        : content.layoutID;
  if (contentID !== manifest.packageID || content.version !== manifest.version) {
    errors.push(`${relativePath(filePath)}: packageID/version 与目标内容不一致`);
  }

  if (['macro', 'buttonProfile'].includes(manifest.packageType)) {
    if (manifest.contentSchemaVersion !== content.schemaVersion || canonicalizeJson(manifest.requirements) !== canonicalizeJson(content.requirements) || manifest.compatibility.minimumRemoteMicVersion !== content.requirements.minimumRemoteMicVersion) errors.push(`${relativePath(filePath)}: 读取要求与内容不一致`);
    errors.push(...transferManifestIssues(content, manifest).map(issue => `${relativePath(filePath)}: ${issue}`));
  }

  const declared = [...manifest.declaredCapabilities].sort();
  const actual = actualCapabilities(manifest.packageType, content);
  if (!arraysEqual(declared, actual)) {
    errors.push(
      `${relativePath(filePath)}: declaredCapabilities 不准确；声明 ${declared.join(", ")}，实际 ${actual.join(", ")}`
    );
  }

  if (manifest.status === "published" && manifest.contentPath.startsWith("examples/")) {
    errors.push(`${relativePath(filePath)}: published manifest 不得引用 examples/`);
  }
  if (relativePath(filePath).startsWith("catalog/manifests/") && manifest.status !== "published") {
    errors.push(`${relativePath(filePath)}: catalog/manifests/ 只能包含 published manifest`);
  }

  if (manifest.verification.status === "realHardware") {
    const recordPath = path.resolve(repositoryRoot, manifest.verification.recordPath);
    if (!recordPath.startsWith(`${repositoryRoot}${path.sep}`) || !(await exists(recordPath))) {
      errors.push(`${relativePath(filePath)}: 真实硬件验证记录不存在：${manifest.verification.recordPath}`);
    }
  }
}

for (const filePath of catalogFiles) {
  const catalog = await loadJson(filePath);
  if (!catalog) {
    continue;
  }
  scanSensitiveValues(catalog, filePath);

  const validate = validators.catalog;
  if (!validate || !validate(catalog)) {
    errors.push(`${relativePath(filePath)}: 不符合 catalog Schema：${formatAjvErrors(validate?.errors)}`);
    continue;
  }

  assertUnique(
    catalog.manifests.map((entry) => entry.manifestPath),
    filePath,
    "manifestPath"
  );
  assertUnique(
    catalog.revocations.entries.map((entry) => canonicalizeJson(entry)),
    filePath,
    "撤销项"
  );

  for (const entry of catalog.manifests) {
    const manifestPath = path.resolve(repositoryRoot, entry.manifestPath);
    if (!manifestPath.startsWith(`${repositoryRoot}${path.sep}`) || !(await exists(manifestPath))) {
      errors.push(`${relativePath(filePath)}: manifestPath 不存在或越出仓库：${entry.manifestPath}`);
      continue;
    }

    const manifest = await loadJson(manifestPath);
    if (!manifest) {
      continue;
    }
    for (const key of ['packageID', 'version', 'contentSchemaVersion']) if (entry[key] !== manifest[key]) errors.push(`${relativePath(filePath)}: 清单 ${key} 与 Manifest 不一致`);
    if (canonicalizeJson(entry.requirements) !== canonicalizeJson(manifest.requirements)) errors.push(`${relativePath(filePath)}: 清单读取要求与 Manifest 不一致`);
    if (entry.manifestDigest !== sha256CanonicalJson(manifest)) {
      errors.push(`${relativePath(filePath)}: manifestDigest 与 ${entry.manifestPath} 的 canonical JSON 不一致`);
    }
  }
}

for (const directory of contentDirectories) {
  for (const filePath of await listFiles(directory)) {
    const fileStat = await lstat(filePath);
    if (!fileStat.isFile() || path.basename(filePath) === ".gitkeep") {
      continue;
    }

    const extension = path.extname(filePath).toLowerCase();
    if (forbiddenContentExtensions.has(extension)) {
      errors.push(`${relativePath(filePath)}: 内容目录包含禁止的可执行或脚本文件`);
    } else if (!allowedContentExtensions.has(extension)) {
      errors.push(`${relativePath(filePath)}: 内容目录包含未允许的文件类型`);
    } else if ([".json", ".sayall"].includes(extension) && !classifiedJsonFiles.has(path.resolve(filePath))) {
      errors.push(`${relativePath(filePath)}: JSON 文件不在已定义的内容或 Manifest 目录中`);
    }
  }
}

if (errors.length > 0) {
  console.error(`校验失败，共 ${errors.length} 项：`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exitCode = 1;
} else {
  console.log(
    `校验通过：${macroFiles.length} 个宏、${buttonProfileFiles.length} 个键位方案、${layoutFiles.length} 个布局、${manifestFiles.length} 个 manifest、${catalogFiles.length} 个 catalog。`
  );
}
