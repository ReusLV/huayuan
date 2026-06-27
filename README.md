# 华源水业小程序与网页

这是整理后的 GitLab 上传包，只保留华源水业相关的小程序源码、网页源码和必要公开素材。

## 目录结构

- `mini-program/`：微信小程序源码，可用微信开发者工具打开。
- `website/`：华源水业静态网页，入口文件为 `website/index.html`。
- `docs/`：小程序使用说明和内部试用说明的 Markdown 版本。

## 已清理内容

本上传包没有包含原始目录里的本机配置、临时脚本、无关演示页面和公司内部资料。详细清单见 `EXCLUDED_FILES.md`。

## 小程序使用

1. 打开微信开发者工具。
2. 选择导入项目。
3. 项目目录选择 `mini-program/`。
4. 如需使用云开发，请在微信开发者工具里确认云环境、云函数和数据库集合配置。

说明：`mini-program/project.config.json` 中保留了小程序 AppID。AppID 不是密钥，但如果仓库将设为公开，建议先确认是否允许公开。

## 网页使用

直接打开 `website/index.html` 即可预览网页。页面使用 Tailwind CDN，联网时样式显示最完整。

## 上传到 GitLab

在这个目录下执行：

```powershell
cd C:\Users\Leran\Desktop\huayuan\gitlab_upload\huayuan-clean
git init
git add .
git commit -m "Initial clean Huayuan mini program and website"
git branch -M main
git remote add origin <你的 GitLab 仓库地址>
git push -u origin main
```
