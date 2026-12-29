import {
  GITHUB_API_BASE,
  githubGet,
  githubPut,
} from "../utils/githubApiClient.js";
import { getLanguageFromExtension } from "../utils/langMap.js";

/**
 *
 * getCommitDiff -> Get Commit Diff between two commits
 * getCommit -> Get Single Commit details
 * getRepoTree -> Ger repository file tree structure
 * getFileContent -> Get File Content from repository
 * commitFile -> Commit a file to repository
 * formatRepoTree -> Format repository tree into a readable structure
 * getFileLanguage ->etermine file language based on extension
 * shouldIncludeFile -> Check if file included in content'
 * truncateContent -> Truncate file content if too large
 */

export async function getCommitDiff(
  access_token,
  owner,
  repo,
  baseSHA,
  headSHA,
) {
  try {
    const url = `${GITHUB_API_BASE}/repos/${owner}/${repo}/compare/${baseSHA}...${headSHA}`;
    const reponse = await githubGet(url, access_token);
    return {
      files: reponse.data.files || [],
      commits: reponse.data.commits || [],
      totalCommits: reponse.data.total_commits || 0,
    };
  } catch (error) {
    console.error("Error fetching commit diff: ", error.message);
    throw new Error(`Failed to fetch commit diff: ${error.message}`);
  }
}

export async function getCommit(access_token, owner, repo, SHA) {
  try {
    const url = `${GITHUB_API_BASE}/repos/${owner}/${repo}/commits/${SHA}`;
    const response = await githubGet(url, access_token);
    return {
      sha: response.data.sha,
      message: response.data.commit.message,
      author: response.data.commit.author,
      files: response.data.files || [],
      stats: response.data.stats,
    };
  } catch (error) {
    console.error(`Error fetching commit: ${error.message}`);
    throw new Error(`Failed to fetch commit: ${error.message}`);
  }
}

export async function getRepoTree(access_token, owner, repo, branch) {
  try {
    const branchUrl = `${GITHUB_API_BASE}/repos/${owner}/${repo}/branches/${branch}`;
    const branchResponse = await githubGet(branchUrl, access_token);
    const treeSHA = branchResponse.data.commit.commit.tree.sha;

    const treeUrl = `${GITHUB_API_BASE}/repos/${owner}/${repo}/git/trees/${treeSHA}?recursive=1`;
    const treeResponse = await githubGet(treeUrl, access_token);

    return {
      sha: treeResponse.data.sha,
      tree: treeResponse.data.tree || [],
      truncated: treeResponse.data.truncated || false,
    };
  } catch (error) {
    console.error("Error fetching repo tree: ", error.message);
    throw new Error(`Failed to fetch repo tree: ${error.message}`);
  }
}

export async function getFileContent(access_token, owner, repo, path, branch) {
  try {
    const url = `${GITHUB_API_BASE}/repos/${owner}/${repo}/contents/${path}?ref=${branch}`;
    const response = await githubGet(url, access_token);

    const content = Buffer.from(response.data.content, "base64").toString(
      "utf-8",
    );

    return {
      path: response.data.path,
      sha: response.data.sha,
      size: response.data.size,
      content: content,
      encoding: response.data.encoding,
    };
  } catch (error) {
    if (error.response && error.response.status === 404) {
      return null;
    }
    console.error(`Error fetching file content (${path}): `, error.message);
    throw new Error(`Failed to fetch file content${error.message}`);
  }
}

export async function commitFile(
  access_token,
  owner,
  repo,
  path,
  content,
  message,
  branch,
  SHA = null,
) {
  try {
    const url = `${GITHUB_API_BASE}/repos/${owner}/${repo}/contents/${path}`;
    const encodedContent = Buffer.from(content).toString("base64");
    const payload = {
      message: message,
      content: encodedContent,
      branch: branch,
    };
    if (SHA) {
      payload.sha = SHA;
    }
    const response = await githubPut(url, payload, access_token);

    return {
      content: response.data.content,
      commit: response.data.commit,
    };
  } catch (error) {
    console.error(`Error commiting files (${path}): `, error.message);
    if (error.response) {
      console.error("Response data: ", error.response.data);
    }
    throw new Error(`Failed to commit file: ${error.message}`);
  }
}

export function formatRepoTree(tree, maxDepth = 3) {
  const ignorePatterns = [
    /^node_modules\//,
    /^\.git\//,
    /^dist\//,
    /^build\//,
    /^coverage\//,
    /^\.next\//,
    /^\.cache\//,
    /^__pycache__\//,
    /^venv\//,
    /^\.venv\//,
  ];

  const filteredTree = tree.filter((item) => {
    return !ignorePatterns.some((pattern) => pattern.test(item.path));
  });

  const structure = {};

  filteredTree.forEach((item) => {
    const parts = item.path.split("/");
    const depth = parts.length;

    if (depth > maxDepth) return;

    let current = structure;
    parts.forEach((part, index) => {
      if (!current[part]) {
        current[part] =
          index === parts.length - 1 && item.type === "blob" ? null : {};
      }
      if (current[part] !== null) {
        current = current[part];
      }
    });
  });

  function formatNode(node, prefix = "", isLast = true) {
    let result = "";
    const entries = Object.entries(node);

    entries.forEach(([key, value], index) => {
      const isLastEntry = index === entries.length - 1;
      const connector = isLastEntry ? "└── " : "├── ";
      const extension = value === null ? "" : "/";

      result += prefix + connector + key + extension + "\n";

      if (value !== null) {
        const newPrefix = prefix + (isLastEntry ? "    " : "│   ");
        result += formatNode(value, newPrefix, isLastEntry);
      }
    });

    return result;
  }

  return formatNode(structure);
}

export function getFileLanguage(fileName) {
  return getLanguageFromExtension(fileName);
}

export function shouldIncludeFile(filename) {
  const relevantExtensions = [
    ".js",
    ".jsx",
    ".ts",
    ".tsx",
    ".py",
    ".java",
    ".cpp",
    ".c",
    ".cs",
    ".go",
    ".rs",
    ".rb",
    ".php",
    ".swift",
    ".kt",
    ".scala",
    ".sh",
    ".bash",
    ".yml",
    ".yaml",
    ".json",
    ".md",
    ".sql",
  ];

  return relevantExtensions.some((ext) => filename.toLowerCase().endsWith(ext));
}

export function truncateContent(content, maxLines = 100) {
  const lines = content.split("\n");
  if (lines.length <= maxLines) {
    return content;
  }

  const truncated = lines.slice(0, maxLines).join("\n");
  return truncated + `\n\n... (truncated ${lines.length - maxLines} lines)`;
}
