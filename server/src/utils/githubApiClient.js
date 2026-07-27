import axios from "axios";

export const GITHUB_API_BASE = "https://api.github.com";

export function githubHeaders(access_token) {
  return {
    Authorization: `Bearer ${access_token}`,
    Accept: "application/vnd.github+json",
  };
}

export function githubGet(url, access_token) {
  return axios.get(url, { headers: githubHeaders(access_token) });
}

export function githubPost(url, data, access_token) {
  return axios.post(url, data, { headers: githubHeaders(access_token) });
}

export function githubPut(url, data, access_token) {
  return axios.put(url, data, { headers: githubHeaders(access_token) });
}

export function gitihubDelete(url, access_token) {
  return axios.delete(url, { headers: githubHeaders(access_token) });
}
