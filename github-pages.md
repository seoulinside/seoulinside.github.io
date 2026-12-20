# Part 2: Getting a Feel for Servers with GitHub, Then Meeting Apache

### The lightest way to experience "put a file in a folder and it becomes an address" using just a README and an index.html

I went through this in the opposite order from Part 1. I played with GitHub first, and only then looked at Apache. The moment I saw Apache's screens, I thought, "Wait, this is almost exactly what I was doing on GitHub," and the whole idea of a server suddenly started to make sense.

This post follows that experience step by step. **You can follow it without having read Part 1.** And if Part 1 felt like too much, try this one first and then go back to Part 1.

**What we will do in this post**

- Chapters 1–2: Sign up for GitHub and create a repository for a root address
- Chapter 3: Get used to Markdown with a README.md
- Chapters 4–5: Upload an index.html and open it as a website
- Chapters 6–7: Sort out the addresses and editing methods that confuse beginners
- Chapters 8–9: Map everything onto Apache (with an optional homework), and see where they differ
- Chapters 10–13: Public repository cautions, troubleshooting, glossary, checklist

**What you need**

- One email address
- A web browser
- Notepad or VS Code (for creating HTML in chapter 4)

There is nothing to install. That is the biggest difference from Part 1. (Only the optional homework in chapter 8 uses the XAMPP setup from Part 1.)

---

## 0. The Big Picture: What Is GitHub Pages?

GitHub Pages is a **static site hosting service**. It takes HTML, CSS and JavaScript files straight from a repository on GitHub, optionally runs them through a build process, and publishes a website.

The key word is **static**. The server does not calculate a page for every request. It **hands over files that were already made, exactly as they are**. That is the same way Apache in Part 1 served the files in `htdocs`. It is not like WordPress in Part 1, which pulled posts out of a database and assembled them with PHP. GitHub Pages does not support server-side languages such as PHP, Ruby or Python.

### Part 1 vs. this post at a glance

**Where the server lives**
- Part 1: my own PC
- This post: GitHub's servers

**Installation**
- Part 1: install XAMPP
- This post: none

**Port forwarding, firewall**
- Part 1: set up by hand
- This post: not needed

**HTTPS, server security patches**
- Part 1: handled by me
- This post: handled by GitHub

**Where files go**
- Part 1: the `htdocs` folder
- This post: a repository

**Address**
- Part 1: `localhost/`
- This post: `username.github.io/`

---

## 1. Signing Up for GitHub

1. Go to `github.com` in your browser and sign up.
2. Verify your email address.
3. Log in and you will see the home screen.

### 1-1. Choose your username carefully

In this post we will build a **root address (`username.github.io`)**, so your username decides the entire address. The first part of `username.github.io` is your GitHub username. You can change it later, but the address changes with it. I recommend something easy to recognize, in lowercase letters and numbers.

### 1-2. Protect your account (two-factor authentication)

Since you have already been through server security in Part 1, here is one recommendation. After signing up, turn on two-factor authentication under **Settings → Password and authentication**. GitHub looks after server security for you, but **you still have to protect your own account.** Menu names can change, so check them on your actual screen.

---

## 2. Creating a Repository: The Name Is the Address

A repository is, simply put, a **project folder**. But if you give it one special name, **the repository itself becomes the very top (root) of your website.** It sits exactly where the `htdocs` folder sat in Part 1.

### 2-1. Steps

1. Click the **+** button in the upper-right corner → **New repository**.
2. Enter the repository name as **exactly `username.github.io`**. (Replace `username` with your GitHub username. For example, if your username is `seoulinside`, use `seoulinside.github.io`.)
3. Set visibility to **Public**.
4. Turn on **Add README file**.
5. Click **Create repository**.

### 2-2. The most common mistakes in the name

- The `username` part must **match your username exactly.** If even one letter differs, it will not work as a root address.
- Do not forget the `.github.io` at the end.
- This type is called a **user site**, and you can have **only one per account**.

### 2-3. (For reference) There is also a sub-path style

If you give the repository a free name like `practice`, the address becomes `username.github.io/practice/`, one level down. This is called a **project site**, and you can have one per repository. To keep the structure simple, this post covers only the root style.

**User site (this post)**
- Repository name: exactly `username.github.io`
- Address: `username.github.io/`
- Part 1 analogy: `localhost/`

**Project site**
- Repository name: anything (for example, `practice`)
- Address: `username.github.io/practice/`
- Part 1 analogy: `localhost/blog/`

> You only get one user site slot per account, so after practicing you can simply replace the contents and keep using it as your real blog or portfolio.

### 2-4. Why Public?

GitHub Pages is available for public repositories on a GitHub Free account, while private repositories need a paid plan such as Pro or Team. So to practice for free, you need Public. **Please read the cautions in chapter 10.**

---

## 3. Warming Up with README.md (Getting Used to Markdown)

At the bottom of your new repository's front page you will see **README.md**. We practice here first. **There is no Pages setup and no deployment wait, so the result appears immediately**, which makes it a first success that is very hard to fail.

### 3-1. How to edit

1. Click `README.md` on the repository page.
2. Click the **pencil icon (Edit)** in the upper right.
3. Write something and click **Commit changes** to save.
4. Go back to the repository's front page and the change is already there.

A **commit** means "save the change and leave a record of it." For now, think of it as the Save button in Notepad.

### 3-2. Practice: write sloppily on purpose

**Experiment 1. Write plain text with no syntax**

```
This is my first practice
This is the second line
```

Save it and look. Even without Markdown syntax, the text displays, but a single Enter is usually treated as a space, so the two lines may appear joined on one line. To separate lines for sure, **leave one blank line** between them.

**Experiment 2. Add syntax one piece at a time**

```
# My Practice Repository

This repository is for **server practice**.

## What I did today

- Signed up for GitHub
- Edited the README
- Upload index.html (coming up)

[GitHub official site](https://github.com)
```

After saving, the heading becomes large, the list becomes a bulleted list, and the link turns blue.

### 3-3. Minimal Markdown cheat sheet

- `# Heading` → large heading (`##` and `###` get smaller)
- `**bold**` → **bold**
- `- item` → bulleted list
- `1. item` → numbered list
- `[text](address)` → link
- blank line → new paragraph

> **Characters that accidentally become syntax**: a `#`, `-` or `1.` at the start of a line, or `*asterisks*` in the middle of a sentence, can change how text looks when you did not intend it. If something looks odd, suspect these characters.

---

## 4. Making an index.html and Uploading It

Now let's upload a real web page. In Part 1 you put WordPress's files into a folder under `htdocs`. Here you put a single hand-made `index.html` into a repository, which is the same idea. **You do not need anything from Part 1 for this chapter.**

### 4-1. Creating the HTML file

Paste the following into Notepad (or VS Code) and save it as `index.html`.

```
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Practice Page</title>
</head>
<body>
  <h1>Hello</h1>
  <p>This is my first practice page.</p>
  <p>A first web page<br>for server practice.</p>
</body>
</html>
```

**Things to check when saving**

- Is the file name `index.html`? Notepad easily saves it as `index.html.txt`. Set the save type to **All files**, and turn on file extension display in File Explorer to check.
- Did you save it with **UTF-8** encoding? Otherwise non-English characters may appear garbled.

### 4-2. Check it on your own PC first

**Double-click** the file and it opens in your browser. It works without any server, and the address bar shows `file:///...`. Checking the look before uploading saves you from repeating upload-and-wait cycles.

### 4-3. Paragraphs and line breaks (`<p>` and `<br>`)

HTML **does not treat pressing Enter in the file as a line break.** You use tags instead.

- `<p>text</p>`: one paragraph. The closing tag `</p>` has a slash.
- `<br>`: a line break inside a paragraph. It needs no closing tag.

```
<p>This is the first line.<br>This is the second line of the same paragraph.</p>
```

The example in 4-1 also uses `<br>` in its last paragraph.

### 4-4. Uploading to GitHub

1. On the repository page, click **Add file → Upload files**.
2. Drag and drop `index.html`.
3. Click **Commit changes** at the bottom.

**If `index.html` appears in the file list, you succeeded.** But this is **not a website yet.** The file has only been put into the repository. This is where beginners get stuck most often, so the next chapter covers it separately.

> **You can make folders too.** Under **Add file → Create new file**, type a file name such as `docs/guide.html` with a slash and both the `docs` folder and the file are created. Folder structure becoming the address works the same way as in Part 1. This file opens at `username.github.io/docs/guide.html`.

---

## 5. Turning On Pages and Visiting Your Site

### 5-1. Settings

1. Click the **Settings** tab at the top of the repository. (If you cannot see it, it is inside the `...` menu.)
2. In the left sidebar, under "Code and automation," click **Pages**.
3. Under **Build and deployment**, under **Source**, choose **Deploy from a branch**.
4. Under **Branch**, choose the branch to publish (usually `main`) and the folder (`/ (root)`), then click **Save**.

**Choose the same place where you put your files.** If you uploaded `index.html` at the very top of the repository, that is `/ (root)`.

### 5-2. Visiting

The address looks like this.

```
https://username.github.io/
```

**Do not panic if it does not open right away.** According to GitHub's official guide, it can take up to 10 minutes for changes to appear on your site after you push them to GitHub. It is usually 1–2 minutes, but sometimes slower. This differs from Apache, where changes appear the moment you save.

**If it worked, you will see your "Hello" page.** It is exactly the same experience as visiting `localhost` in Part 1. What changed is that **anyone can open this address right now, on a phone or from another country.** And you did it without port forwarding, without checking your public IP and without touching a firewall.

---

## 6. Sorting Out the Confusing Addresses

This is what confuses beginners most. **One-line rule: if the address contains `github.com`, it is the repository management screen; if it contains `github.io`, it is the website.**

**① Repository screen (file management)**
- Address: `github.com/username/username.github.io`
- What you see: file list, README
- Part 1 analogy: opening the htdocs folder in File Explorer

**② File editing screen**
- Address: `github.com/username/username.github.io/edit/main/filename`
- What you see: the file editing screen
- Part 1 analogy: opening a file in Notepad to edit it

**③ The website**
- Address: `username.github.io/`
- What you see: the finished website
- Part 1 analogy: visiting localhost in a browser

Even for the same `index.html`, opening it on the `github.com` side shows **code**, and you have to open it on the `github.io` side to see a **web page**. If you wonder "why is my HTML showing as code?", check the domain in the address.

There is also a `raw.githubusercontent.com` address that shows a file's contents as they are, but you do not need it at the practice stage.

---

## 7. How to Edit, and What to Bookmark

### 7-1. Editing does not have a separate address

There is no separate address for editing. When you **click a file on the repository screen and press the pencil icon (Edit)**, you enter the editing screen. The only change in the address is that `blob` (view) in the middle becomes `edit`. When you finish, save with **Commit changes**. The branch name (`main`) can differ by repository.

### 7-2. Two bookmarks are enough

- **Bookmark 1**: `github.com/username/username.github.io` (the entrance for managing and editing files)
- **Bookmark 2**: `username.github.io/` (to check the finished website)

### 7-3. Workflow

```
[Edit on github.com] → Commit → (1–2 minutes, up to 10) → [Check on github.io]
```

If you edited something and it does not seem to change, suspect one of two things. It may still be deploying, or your browser may be remembering the old screen (cache). Wait a moment and **refresh (Ctrl+F5)**.

### 7-4. A tip for practicing alone

At first, **edit in just one place, the web editor.** If you edit on the web and also on your PC, a "conflict" can appear later. Editing on your PC (GitHub Desktop, VS Code + Git) is the next step, once you are comfortable.

---

## 8. And Then I Met Apache

This is the heart of this post. Apache is the web server you ran on your own PC in Part 1 (installed with XAMPP). If you skipped Part 1, simply think of it as a program that hands the files in a folder to browsers. Map what you did on GitHub straight onto it. Because we built the root style, **one repository corresponds one-to-one with one `htdocs` folder.**

- Repository `username.github.io` → the `htdocs` folder itself
- Uploading `index.html` at the top of the repository → putting `index.html` in `htdocs\`
- Visiting `username.github.io/` → visiting `localhost/`
- Creating `docs/guide.html` → putting a file at `htdocs\docs\guide.html`
- Visiting `username.github.io/docs/guide.html` → visiting `localhost/docs/guide.html`
- A 404 for an address that does not exist → a 404 for an address that does not exist

**"The folder name is the address." "`index.html` is that folder's default document."** These two sentences you learned on GitHub apply to Apache exactly as they are. So even among unfamiliar installation screens and configuration files, you develop **an eye for recognizing what you already know**: "Ah, this folder is that folder." That was the moment servers suddenly got easier for me.

### Optional homework (needs Part 1's XAMPP): put the same file in the root of Apache

If you skipped Part 1, you can skip this homework. Everything else in this post works without it.

In Part 1 we used the `htdocs\blog\` subfolder to avoid conflicts. This time we put it in the **root (`htdocs\`)**, just like on GitHub. But there is one trap.

> **Trap: XAMPP's default `index.php`**
> XAMPP's `htdocs` comes with an `index.php` already in it (the file that redirects to the dashboard). In a typical XAMPP setup, when you visit a directory, `index.php` is chosen before `index.html`. So if you only add `index.html`, you may be redirected to the XAMPP dashboard instead of seeing your page. Defaults can differ by version, so check it yourself.

This trap is a good chance to learn **which file opens first when you visit a directory.** That rule is decided by Apache's `DirectoryIndex` setting.

1. **Start** Apache in the XAMPP Control Panel.
2. Rename `A:\xampp\htdocs\index.php` to `index.php.bak`. (**Do not delete it**, only rename it. You need to be able to put it back later.)
3. Put the `index.html` from chapter 4 into `A:\xampp\htdocs\`.
4. Visit `http://localhost/` in your browser.
5. Check that the same page you saw on GitHub Pages appears.
6. When you are done, rename `index.php.bak` back to `index.php`.

Note that the WordPress from Part 1 lives separately in `htdocs\blog\`, so it keeps opening at `http://localhost/blog/` regardless of this exercise.

> **If you left port forwarding open from Part 1**, this `index.html` is now public on the internet too. When you finish practicing, do not forget to close the port forwarding rule on your router.

---

## 9. Similar, but Not the Same

### 9-1. Markdown: GitHub's convenience, DIY on Apache

README.md being displayed nicely on the repository's front page, and `.md` files being converted into web pages, are things **GitHub does for you behind the scenes.** Apache simply hands over files as they are, so if you put a `.md` file there it is not converted. Depending on the browser, you may see the raw text or get a download prompt.

- **index.html**: **a principle of servers** that works identically in both environments
- **Markdown conversion**: **a convenience of the platform** that GitHub adds on top. On Apache you either convert to HTML ahead of time with Jekyll or Hugo and put the result there, or attach a conversion script yourself.

The more comfortable you get with Markdown, the easier GitHub becomes. Not just READMEs, but issues, wikis and comments are mostly written in Markdown. Still, separating how much of that convenience belongs to GitHub helps you understand servers.

> **Going further (try this later)**: You can use Pages' Jekyll conversion to turn `index.md` into a web page. In that case `first.md` opens on the website under the name `first.html`, so writing the file extension as `.html` when you add links is easy to get confused about. Until the basic concepts settle, I recommend practicing around `index.html`.

### 9-2. Other differences

**Applying changes**
- GitHub Pages: wait for deployment after a commit (up to 10 minutes)
- Apache on my PC: instant after saving

**Server configuration files**
- GitHub Pages: cannot touch them
- Apache on my PC: edit `httpd.conf`, `.htaccess` and so on yourself

**Directory listing**
- GitHub Pages: not supported
- Apache on my PC: when there is no `index` file, shows a listing or a 403 depending on settings

**File permissions (403 errors)**
- GitHub Pages: you will rarely run into them
- Apache on my PC: you face them and fix them yourself

**Server logs**
- GitHub Pages: you cannot view them
- Apache on my PC: check `access.log` yourself

**PHP, databases**
- GitHub Pages: not possible
- Apache on my PC: possible

**HTTPS, security patches**
- GitHub Pages: handled by GitHub
- Apache on my PC: handled by you

GitHub's official documentation says that when a GitHub Pages site is visited, the visitor's IP address is logged and stored for security purposes. But you cannot open those records yourself. The experience from Part 1 of using `access.log` to see unfamiliar connection attempts with your own eyes is not possible on GitHub.

### 9-3. An honest conclusion

**You cannot learn server operation from GitHub alone.** GitHub hides the real work of running a server: configuration, permissions, logs and ports. But the flip side is that it **leaves only the skeleton of a server (folders, addresses, index) in view**, which makes it an excellent entrance for grasping the concepts.

- Want to grasp the concepts first → start with GitHub
- Want to experience operation firsthand → Apache from Part 1

I started on the light side, and when I saw the heavy side it felt like meeting a familiar face. Whichever side you start from is fine.

---

## 10. Cautions for Public Repositories (Security Did Not Disappear, Its Type Changed)

The security burden in Part 1 (opening ports, database passwords, attack logs) came from **my PC being the server.** With GitHub Pages that burden structurally disappears. In its place, a different kind of caution is needed.

- **Anyone can see files in a Public repository.**
- **Do not upload passwords, API keys or personal information.** The `wp-config.php` from Part 1 contains the database password, so you must never upload it.
- **Anything you upload once can remain in the change history (commit history) even after you delete the file.** If you uploaded something by mistake, change that password immediately.
- **Protect the account itself.** I recommend a strong password and two-factor authentication.
- **A root site is your account's main address.** Whatever you put on `username.github.io` is published at an address containing your name, so even for practice, make sure no personal information shows.

---

## 11. Troubleshooting at a Glance

**`username.github.io` shows 404**
→ Pages is not turned on yet (chapter 5), or it is still deploying. Wait up to 10 minutes.

**Still 404 after that**
→ Check that the repository name matches `yourusername.github.io` **exactly.** (2-2)

**I uploaded the file but it does not show on the site**
→ Uploading alone does not make a website. Check Source and Branch under Settings → Pages.

**The HTML shows as code instead of a web page**
→ You probably opened it through a `github.com` address. Open it through the `github.io` address.

**Non-English characters are garbled**
→ Check that `<meta charset="UTF-8">` is there and that you saved the file as UTF-8.

**I edited it but nothing changed**
→ It is deployment delay or cache. Wait a moment, then refresh with Ctrl+F5.

**It was saved as `index.html.txt`**
→ Turn on file extensions and rename it to `index.html`.

**A subfolder address shows 404**
→ Check that the folder has an `index.html`, or that you typed the file name exactly.

**On Apache's root I see the XAMPP dashboard instead of my page**
→ The default `index.php` was chosen first. See the trap in chapter 8.

**Images do not show**
→ Check that the path is right. At first, finish with a single file (`index.html`) and leave images for the next step.

> Menu names and positions on GitHub's screens change often. If the screen descriptions in this post differ from what you see, also refer to the official documentation (the GitHub Pages quickstart at docs.github.com).

---

## 12. Glossary

- **Repository**: a project folder. Files and their change history are stored together.
- **README.md**: a repository's introduction. It is in Markdown format and shown on the repository's front page.
- **Markdown**: a syntax for easily formatting text. It can be converted to HTML.
- **Commit**: saving a change and leaving a record of it
- **GitHub Pages**: a static hosting feature that publishes a repository's files as a website
- **Static site**: a site that hands over pre-made files as they are (no PHP, no database)
- **User site / project site**: `username.github.io/` (repository named `username.github.io`, one per account) / `username.github.io/repository-name/`
- **Root**: the topmost path of a website (`/`). In Apache this corresponds to the `htdocs` folder.
- **DirectoryIndex**: the Apache setting that decides which file is shown by default when a directory is visited
- **Public / Private**: a repository's visibility
- **Jekyll**: a static site generator that converts Markdown and similar files into HTML

---

## 13. Checklist

- ☐ Sign up for GitHub and set up two-factor authentication
- ☐ Create the repository named **exactly `username.github.io`** (Public, with README)
- ☐ Edit README.md and commit
- ☐ Practice Markdown syntax (headings, lists, links)
- ☐ Write `index.html` (UTF-8) and check it by double-clicking on your PC
- ☐ Upload it to the repository and commit
- ☐ Choose the publishing branch under Settings → Pages
- ☐ Confirm `username.github.io/` opens (wait up to 10 minutes)
- ☐ Register two bookmarks
- ☐ (Optional, if you did Part 1) **Put the same `index.html` in Part 1's `htdocs\` and check `localhost/`** (rename `index.php` and restore it afterward)
- ☐ Check that no passwords or personal information are in the repository
- ☐ (If you opened it in Part 1) Close the router's port forwarding

---

## Closing

Uploading a single `index.html` to GitHub and opening it as a website takes about 30 minutes. But that experience creates a moment in front of Apache where you think, **"Ah, I know this."** Getting into servers does not have to start with the heavy side.

**Next time (Part 3):** Part 1 ended by saying Part 2 would cover domains and HTTPS. I put this lighter detour first, so those two topics move to Part 3, where we give the server a name (a domain) and a padlock (HTTPS).
