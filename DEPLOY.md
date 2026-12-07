# 部署到 GitHub Pages

这个作品是纯静态页面，不需要服务器端，也不需要构建。GitHub Pages 可以直接托管。

## 方案 A：网页上传（最快，不需要 Git）

1. 登录 GitHub，右上角 **+ → New repository**。
2. 名字建议 `two-qinhuai`，可见性选 **Public**（免费版 Pages 需要公开仓库），不要勾选 README / .gitignore。
3. 进入空仓库，点 **uploading an existing file**。
4. 打开 `Projs\TwoQinhuai-deploy\`，把里面的**全部内容**拖进上传框：
   - `index.html`
   - `styles.css`
   - `app.js`
   - `assets/` 整个文件夹
   - `README.md`
   - `.nojekyll`（Windows 资源管理器里可能隐藏，可先不用管）
5. 等文件列表出现后，点 **Commit changes**。
6. 进入仓库 **Settings → Pages**：
   - **Source** 选 **Deploy from a branch**
   - **Branch** 选 **main**，目录选 **/ (root)**
   - 点 **Save**
7. 等 1–2 分钟，访问：
   `https://<你的 GitHub 用户名>.github.io/two-qinhuai/`

> 如果首页 404，先等 Pages 构建完成；或在 **Actions** 里看 `pages build and deployment` 是否成功。

## 方案 B：本机有 Git 时

在 `Projs\TwoQinhuai-deploy` 目录里：

```powershell
git init
git add .
git commit -m "Two Qinhuai: a sound-image archive"
git branch -M main
git remote add origin https://github.com/<你的用户名>/two-qinhuai.git
git push -u origin main
```

然后按方案 A 的第 6 步开启 Pages。

## 方案 C：让我用便携版 gh 自动部署

本机当前没有 `git` / `gh`，也没有 GitHub 凭据。如果你愿意：

1. 我下载 GitHub CLI 便携版到 `Tmp`，不走系统安装。
2. 你在浏览器里完成一次 GitHub 设备授权（只需一次）。
3. 我用 GitHub API 建仓库、上传文件、开启 Pages，最后把公开链接给你。

这条路需要你在场点一次授权；不会把 token 发到聊天里。

## 注意

- **仓库必须 Public**（免费账户）。
- 作品约 9.5 MB，GitHub Pages 完全够用。
- 如果 `.m4a` 在某些浏览器里不播放，换成 Chrome/Edge 打开；GitHub Pages 对 `.m4a` 的 MIME 一般是 `audio/mp4`。
- 页面里的链接是相对路径，放在 `https://<user>.github.io/<repo>/` 子路径下也能正常工作。
- 想改仓库名，Pages 链接里的路径也要跟着改；页面本身不用改。
