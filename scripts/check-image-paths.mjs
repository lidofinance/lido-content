#!/usr/bin/env -S yarn zx

// lido-landing copies every local image an article references into its public
// folder at build time. A path that leaves articles/img/ would publish whatever
// file it points to, so only PNG/SVG files inside articles/img/ are allowed.

const ARTICLES_DIR = "lido-landing/how-lido-works/articles";
const IMAGES_DIR = "img";
const ALLOWED_EXTENSIONS = [".png", ".svg"];

// Same pattern lido-landing uses to find images: ![alt](src) or ![alt](src "title")
const IMAGE_REGEX = /!\[([^\]]*)\]\(([^)]+)\)/g;

class CheckError {
  constructor(message, line) {
    this.message = message;
    this.line = line;
  }
}

/**
 * @param {string} src
 * @returns {string | null} the problem, or null when the path is allowed
 */
const checkImageSource = async (src) => {
  if (src.startsWith("http://") || src.startsWith("https://")) {
    return null; // remote images are not copied by the build
  }

  // the build joins the whole captured value, so a title or a space is not allowed either
  if (/\s/.test(src)) {
    return `Image path "${src}" must not contain spaces or a title`;
  }

  if (src.includes("\\") || /%2e|%2f|%5c/i.test(src)) {
    return `Image path "${src}" must not contain backslashes or encoded characters`;
  }

  const normalized = path.posix.normalize(src);
  if (
    path.posix.isAbsolute(normalized) ||
    !normalized.startsWith(`${IMAGES_DIR}/`) ||
    normalized.split("/").includes("..")
  ) {
    return `Image path "${src}" must stay inside ${IMAGES_DIR}/`;
  }

  if (
    !ALLOWED_EXTENSIONS.includes(path.posix.extname(normalized).toLowerCase())
  ) {
    return `Image "${src}" must be one of ${ALLOWED_EXTENSIONS.join(", ")}`;
  }

  const filePath = path.join(ARTICLES_DIR, normalized);
  const stat = await fs.lstat(filePath).catch(() => null);
  if (!stat || !stat.isFile()) {
    return `Image "${src}" does not exist as a regular file in ${ARTICLES_DIR}/${IMAGES_DIR}/`;
  }

  return null;
};

/**
 * @param {string} content
 * @returns {Promise<CheckError[]>}
 */
const checkImages = async (content) => {
  const result = [];

  // matched over the whole file, as the build does: a path can span lines
  for (const match of content.matchAll(IMAGE_REGEX)) {
    const problem = await checkImageSource(match[2].trim());
    if (problem) {
      const line = content.slice(0, match.index).split("\n").length;
      result.push(new CheckError(problem, line));
    }
  }

  return result;
};

const main = async () => {
  const pages = await glob([`${ARTICLES_DIR}/*.md`]);

  let errors = false;
  await Promise.all(
    pages.map(async (page) => {
      const content = await fs.readFile(page, "utf-8");
      const results = await checkImages(content);

      if (results.length != 0) {
        for (let result of results) {
          console.error(`${page}:${result.line}: 🚨 ${result.message}`);
        }
        errors = true;
      } else {
        console.log(`${page}: ✅ Ok`);
      }
    }),
  );
  if (errors) {
    process.exit(1);
  }
};

void main();
