# Practicing Building a Server on a Home PC, Part 1

**Installing WordPress (WordPress.org) with XAMPP on Windows 10, then reaching it from your phone over the internet**

This post is a record of what actually tripped me up, and what confused me, while installing everything on my own PC. The short version: **it works very well.** Follow it from start to finish and you will have the WordPress admin screen open on your own PC in about 30 minutes.

**What this post covers**

- Chapters 1–6: Installation
- Chapters 7–8: Understanding how it all fits together
- Chapter 9: Practicing outside access from a phone using your public IP
- Chapters 10–11: A troubleshooting list and a glossary
- Domain names and HTTPS come in Part 2.

**Test environment (December 2026)**

- Windows 10
- XAMPP 8.3.37 (PHP 8.3.37, MariaDB 10.11.19)
- phpMyAdmin 5.2.3
- WordPress 7.2
- KT 1G internet (semi-static IP), a Korean ISP

---

## 0. Goal and Big Picture

The goal of chapters 1–8 is just one thing:

**Get WordPress running inside my own PC.**

Then in chapter 9, we confirm that it can be reached from outside, using a phone. The real point of Part 1 is to get a hands-on feel for "what a server is actually made of."

### The 3 things WordPress needs to run

- **Web server**: receives browser requests and sends back responses. In XAMPP, this is Apache.
- **PHP**: runs the WordPress program. In XAMPP, it is also called PHP.
- **Database**: stores posts, settings and accounts. In XAMPP, this is MariaDB (MySQL-compatible).

**XAMPP** is the tool that installs all three at once. The order of work is:

1. Install XAMPP → start Apache and MySQL
2. Download and unzip WordPress
3. Create a database
4. Place the files
5. Run the setup screen

### What you need

- A Windows 10 PC (Windows 7, 8, 10 and 11 are supported)
- An internet connection (for downloads)
- About 1 GB or more of free disk space

---

## 1. Installing XAMPP

### 1-1. Download

Get it from the official site.

- XAMPP official download: https://www.apachefriends.org/download.html

The page lists Windows, Linux and macOS side by side. Be sure to click **Download (64 bit)** under **XAMPP for Windows**.

### 1-2. Which PHP version should you pick?

As of December 2026, when I installed it, the Windows section offered three versions. Version numbers keep changing, so judge by the latest list you see on screen.

- XAMPP 8.3.37 (PHP 8.3.37), about 190 MB
- XAMPP 8.4.28 (PHP 8.4.28), about 192 MB
- XAMPP 8.5.13 (PHP 8.5.13), about 193 MB

I chose **8.3.37**. If PHP is too new, some themes and plugins may not be compatible and can show warnings. If you plan to move the site to a hosting service later, the best choice is **to match the PHP version that host supports**.

### 1-3. Things to watch out for during installation

1. **Do not install into `C:\Program Files`.** Windows User Account Control (UAC) can cause permission problems. The default, `C:\xampp`, is the safest.
2. I installed on my **A drive** because of disk space. Any drive works as long as it is not `Program Files`. In this post I will write the path as `A:\xampp`. Read it as `C:\xampp` if you used the default.
3. If a **Windows Firewall warning** appears during installation, **allow** Apache.
4. On the component selection screen, having Apache, MySQL, PHP and phpMyAdmin checked is enough.

### 1-4. Starting Apache and MySQL

1. Launch the **XAMPP Control Panel**.
2. Click **Start** next to **Apache** and next to **MySQL**.
3. If both module names turn **green**, everything is working.

> **If you get stuck:** If Apache shuts off right away, it is usually because another program is already using port 80 or 443. Common culprits are Skype, the Windows web server (IIS) and VMware.
>
> To find out which program it is, open Command Prompt (`cmd`), type `netstat -ano | findstr :80`, and look up the rightmost number (the PID) on the "Details" tab of Task Manager.
>
> If MySQL shuts off, check whether another MySQL installation is already using port 3306. To change a port, use **Config → Service and Port Settings** at the top right of the Control Panel. Note that if you change Apache's port to 8080, every address in this post needs `:8080` added to it.

### 1-5. Checking phpMyAdmin

Type this address into your browser.

- http://localhost/phpmyadmin

If the page opens and shows information like the following, your environment is ready. This is what my screen showed:

- Server type: **MariaDB**, server version 10.11.19
- Web server: Apache/2.4.71 (Win64)
- PHP version: 8.3.37
- User: root@localhost
- phpMyAdmin version 5.2.3

If you get this far, all three pillars of a server (Apache, PHP, MariaDB) are alive on your own PC.

---

## 2. Downloading and Unzipping WordPress

### 2-1. Download

- WordPress official download: https://wordpress.org/download/

What you get here is the **WordPress.org** edition (the self-install version). A file named `wordpress-x.x.x.zip` will download.

> Note: **WordPress.org** and **WordPress.com** are different. .org is open-source software you install on a server yourself. .com is a hosted service you can use just by signing up. This series is about practicing building a server, so we use .org.

### 2-2. Unzipping

Right-click the downloaded zip file → **Extract**, and a `wordpress` folder appears.

---

## 3. Creating the Database

WordPress stores posts in a **database**, not in files. So we create an empty database first.

1. Go to http://localhost/phpmyadmin
2. Click **New** at the top of the left-hand list (or **Databases** in the top menu)
3. Database name: `wordpress`
4. Collation: choose `utf8mb4_general_ci`
5. Click **Create**

If `wordpress` appears in the left-hand list, it worked.

### DB settings used in this post

- Database name: `wordpress`
- Username: `root`
- Password: left empty
- Host: `localhost`
- Table prefix: `wp_`

> **Security warning:** XAMPP's default is user `root` with no password. That is fine **if you only practice inside your own PC**, but if you plan to expose the site to the internet, you must never leave it like this. Chapter 9 covers this in detail.

---

## 4. Placing the Files (the Most Confusing Part)

### 4-1. What is the htdocs folder?

XAMPP's Apache uses the `A:\xampp\htdocs\` folder as the **top-level folder of your website**. The structure inside it becomes the address.

- `A:\xampp\htdocs\` → http://localhost/
- `A:\xampp\htdocs\blog\` → http://localhost/blog/
- `A:\xampp\htdocs\wordpress\` → http://localhost/wordpress/

Just remember: **the folder name is the address.** htdocs itself does not appear in the address.

### 4-2. I used a blog folder

htdocs already contains XAMPP's default files (`index.php`, a `dashboard` folder and so on). Installing directly on top of them can cause conflicts, so I chose the **subfolder approach**.

1. Create a `blog` folder inside `A:\xampp\htdocs\`.
2. Open the unzipped `wordpress` folder.
3. Inside it, select everything with `Ctrl + A` and copy with `Ctrl + C`.
4. Open `A:\xampp\htdocs\blog\` and paste with `Ctrl + V`.

### 4-3. Copy the contents, not the folder itself

I got confused here once too. The correct answer is to copy **only the contents**.

**Correct layout**

```
A:\xampp\htdocs\blog\
 ├─ wp-admin\
 ├─ wp-content\
 ├─ wp-includes\
 ├─ index.php
 ├─ wp-config-sample.php
 ├─ wp-login.php
 └─ ... (the remaining files)
```

**Wrong layout**

```
A:\xampp\htdocs\blog\wordpress\wp-admin\ ...
```

If everything sits one level deeper, the address becomes `http://localhost/blog/wordpress/wp-admin/install.php`, which no longer matches the addresses in this post. In that case, either move the inner files up one level, or add `/wordpress/` to the address when you visit.

### 4-4. A quick check that the placement is right

In File Explorer, check that this file actually exists:

```
A:\xampp\htdocs\blog\wp-admin\install.php
```

If it is there, the placement is correct.

---

## 5. Running the WordPress Installer

### 5-1. Opening the setup screen

Type this into your browser's address bar.

- http://localhost/blog/wp-admin/install.php

A language selection screen appears first. Choose your language and click Continue. Because there is no `wp-config.php` file yet, the address changes to `setup-config.php` and you land on the setup preparation screen. That is normal. I saw a "Before getting started" screen like this:

> Welcome to WordPress. Before getting started, we need some information on the database. You will need to know the database name, username, password, host and table prefix.

WordPress uses this information to create the `wp-config.php` file for you. You can also create it by hand if you prefer. The official documentation explains it in detail.

- wp-config.php official guide: https://developer.wordpress.org/advanced-administration/wordpress/wp-config/

Click **Let's go!**

### 5-2. Entering DB details (watch for the trap)

- Database name: `wordpress`
- Username: `root`
- Password: **leave completely empty**
- Database host: `localhost`
- Table prefix: `wp_`

**The trap:** The username and password fields may already contain the words "username" and "password." They might not be gray hint text but **actual entered values**, so clear each field once before typing. The password field must contain no characters at all.

When you submit, you will see this message:

> **Successful database connection** – WordPress can now communicate with your database.

### 5-3. If you got an error

"Error establishing a database connection" is almost always one of these:

1. Is **MySQL in the Start state** in the XAMPP Control Panel?
2. Did you **create the `wordpress` database** in phpMyAdmin?
3. Are there **leftover default words** in the username or password fields?

### 5-4. Entering site information

Click **Run the installation** and a screen asks for the following:

- **Site title**: any name you like (can be changed later)
- **Username**: the admin ID. Something other than `admin` is recommended.
- **Password**: be sure to write it down
- **Email**: only the format has to be valid (nothing is actually sent locally)
- **Search engine visibility**: irrelevant for local practice, either choice is fine

Click **Install WordPress** and you will see this:

> **Success!** WordPress has been installed.

### 5-5. Summary of addresses

- Admin screen: http://localhost/blog/wp-admin/
- Site front page: http://localhost/blog/
- Login page: http://localhost/blog/wp-login.php
- phpMyAdmin: http://localhost/phpmyadmin

After logging in, the dashboard opens. I got **WordPress 7.2**, with a notice at the top saying "11 updates available." It is a good idea to click through and bring your themes and plugins up to date.

---

## 6. Settings Worth Doing Right After Installation

1. **Apply updates:** Click the update notice at the top → update themes and plugins
2. **Set permalinks:** Settings → Permalinks → choose "Post name" → Save
3. **Check the time zone:** Settings → General → set the time zone to your own
4. **Clean up sample content:** delete the "Hello world!" post, the "Sample Page" and the sample comment

### The routine each time you use it

1. Launch the XAMPP Control Panel
2. **Start** Apache and MySQL
3. Go to http://localhost/blog/wp-admin/

After a PC reboot everything is off, so you have to click Start again.

---

## 7. Concepts I Understood After Installing (the Heart of This Post)

More than the installation itself, the bigger payoff was understanding "what is this thing, structurally?"

### 7-1. localhost means "this PC itself"

Let's take `http://localhost/blog/` apart.

- `http://`: the way the web is accessed
- `localhost`: this very PC (127.0.0.1 as an IP)
- `/blog/`: the `A:\xampp\htdocs\blog\` folder

It does not go out to the internet, and it does not pass through your router. The browser on your PC is talking to the Apache on that same PC. That is why **if someone else types the same address, it connects to their own PC** and they cannot see your site.

Here is who can reach each kind of address:

- **localhost / 127.0.0.1**: this PC only
- **192.168.x.x (internal IP)**: devices on the same router (Wi-Fi)
- **Public IP or domain name**: the whole internet (after settings such as port forwarding)

In other words, your PC is currently **both the server and the customer (the browser)**.

```
[My PC]
 ├─ Server role: Apache + PHP + MariaDB (XAMPP) → runs WordPress
 └─ Customer role: browser → connects to http://localhost/blog/
```

### 7-2. Posts are stored in a database, not in files

It is not like GitHub, where files like `post.md` pile up in a folder. Here is what is stored where:

- **Posts, pages, comments**: DB (`wp_posts`, `wp_comments` tables)
- **Site settings, user accounts**: DB (`wp_options`, `wp_users` tables)
- **Uploaded images and files**: `A:\xampp\htdocs\blog\wp-content\uploads\`
- **Themes**: `A:\xampp\htdocs\blog\wp-content\themes\`
- **Plugins**: `A:\xampp\htdocs\blog\wp-content\plugins\`

If you open the `wordpress` DB → `wp_posts` table in phpMyAdmin, you can see the "Hello world!" post sitting there as **one row of a table**. Every time a page is opened, PHP pulls the content out of the DB and builds it into HTML.

### 7-3. The database exists as folders on your drive

MariaDB data is normally stored here:

```
A:\xampp\mysql\data\
 ├─ wordpress\      ← the WordPress DB you just created
 ├─ mysql\          ← MariaDB's system data
 ├─ phpmyadmin\
 ├─ ibdata1         ← shared InnoDB data file
 └─ ...
```

**Do not copy, move or delete these files directly.** Touching them while MariaDB is running can corrupt the DB. For backups, the safe method is not copying files but using phpMyAdmin's **Export** to create a `.sql` file.

### 7-4. A complete backup has two parts

Posts live in the DB, while images, themes and plugins live in folders, so you need to keep both:

1. phpMyAdmin → select the `wordpress` DB → **Export** → `.sql` file
2. Copy the `A:\xampp\htdocs\blog\wp-content\` folder

### 7-5. Similar to a word processor, but different

**Word processor (Word, Hangul)**

- Storage: `.docx` or `.hwp` files
- Running: works right after installing
- Output: a document file
- End purpose: printing, sending the file

**WordPress**

- Storage: rows in a DB
- Running: Apache, PHP and MariaDB must be on
- Output: a website (every post gets a URL)
- End purpose: publishing on the web

### 7-6. It is not a Markdown (md) editor

WordPress posts are not stored as `.md` but as HTML markup for the block editor. If your goal is documents to upload to GitHub, a Markdown editor like VS Code or Typora is far more convenient.

---

## 8. So What Is This Good For? Three Uses

1. **Practice and learning:** a lab where you can freely change themes, plugins and menus. Possible right now.
2. **Build, then move:** finish the site locally, then move it to a hosting service to publish. This is the most common approach.
3. **Exposing your own PC as a server:** open it to the outside with port forwarding or a tunnel. We try this in chapter 9. Domain and HTTPS come in Part 2.

### Moving a site: back up → import

```
[WordPress on my PC] → create backup file → import into [WordPress on the host]
```

**Method 1. Move everything at once**

- Plugin: **All-in-One WP Migration** https://wordpress.org/plugins/all-in-one-wp-migration/
- Install it on both WordPresses → export locally (a `.wpress` file) → import on the host
- Posts, settings, images, themes and plugins all come along, and the address change is handled automatically.

**Method 2. Move only the post content**

- Tools → Export → XML file → on the other WordPress, Tools → Import
- This XML method is also the standard way to move to WordPress.com. However, images that point to localhost addresses cannot be downloaded from outside and may be missing.

As far as I know, other writing platforms like Medium do not accept `.wpress` or XML files as they are. In that case, copying and pasting posts, or importing from the address of an already-published post, is the realistic approach. Platform features change often, so check the current help pages when you actually do it.

### An honest conclusion

**If your only goal is to write and publish,** installing locally is a detour. Using WordPress.com or a hosting service directly is faster. Local installation makes sense in cases like these:

- You want to learn WordPress itself
- You are developing themes or plugins
- You want to test changes before altering a site's structure
- **You want to learn how a server works by building one yourself** ← the purpose of this series

---

## 9. Reaching It from Outside: Phone Access via Your Public IP

So far the site opens only through `localhost`. In chapter 9, we **find your public IP address and connect to the site from outside using that address.** It worked well for me on KT 1G internet (semi-static IP). It may not work depending on your ISP and router, so if it fails, see the checklist in 9-9 and the symptom list in chapter 10.

> **Order matters.** From the moment you open a port, anyone on the internet can try to reach the Apache on your PC. So do the **security preparation (9-2) before port forwarding (9-5).**

### 9-1. The overall flow

```
[Phone (LTE/5G)] → Internet → [KT router public IP:80] → port forwarding → [PC internal IP:80] → Apache → WordPress
```

The order of tasks:

1. Security preparation (DB password, admin account) → 9-2
2. Find your public IP → 9-3
3. Find and fix your PC's internal IP → 9-4
4. Forward port 80 on the router → 9-5
5. Allow Apache in Windows Firewall → 9-6
6. Set the WordPress address → 9-7
7. Connect from a phone with Wi-Fi turned off → 9-8

### 9-2. Security preparation (before opening any port)

Until now the `root` user had no password. That was fine while using it only inside your PC, but for a site you will open to the outside, you must change it. Do steps 1)–3) below **all in one go.** If you stop halfway, the site will show a database connection error.

**1) Set a root password**

In phpMyAdmin, go to **User accounts** at the top, then for the `root` user choose **Edit privileges → Change password.** If `root` appears on several rows by host name (`localhost`, `127.0.0.1`, `::1`), change **all of them to the same password.**

**2) Match phpMyAdmin's login details**

Before opening `A:\xampp\phpMyAdmin\config.inc.php` in Notepad (as administrator), make a backup copy. Once you change the password, phpMyAdmin can no longer connect with its old settings. Pick one of two options:

- Simple: put the new password between the quotes in `$cfg['Servers'][$i]['password'] = '';`
- Safer: change `$cfg['Servers'][$i]['auth_type']` to `'cookie'` and leave the password line empty. Then a login window appears every time you open phpMyAdmin.

**3) Match WordPress's connection details**

Put the same password into `DB_PASSWORD` in `A:\xampp\htdocs\blog\wp-config.php`.

```php
define( 'DB_USER', 'root' );
define( 'DB_PASSWORD', 'the new password you chose' );
```

**4) Recommended: create a dedicated DB user for WordPress**

If WordPress connects as `root`, a hacked site puts the entire DB server at risk. In phpMyAdmin, create a new user such as `wp_user` (host `localhost`), grant it **all privileges only on the `wordpress` database**, then change `DB_USER` and `DB_PASSWORD` in `wp-config.php` to that user. This leaves `root` for administration only.

**5) Clean up the admin account**

If you used `admin` during installation, go to the admin screen → **Users → Add New**, create an administrator with a different name, and log in with it. Then delete the `admin` account, choosing to reassign its posts to the new account. Use a long, complex password.

**6) A limitation to know: it is still HTTP**

The `http://` address is not encrypted. If you log in as admin from outside, your ID and password can travel in plain text, so I recommend **not logging in as admin from outside until Part 2, where we apply HTTPS.** In this chapter, we only check that the front page appears.

### 9-3. Finding your public IP

Compare two things.

1. **The WAN IP on your router's admin page** (the internet connection status screen). If you type `ipconfig` in Command Prompt, the "Default Gateway" address it shows will often open the router admin page when entered into a browser.
2. **The IP shown on a "what is my IP" site**
   - https://api.ipify.org
   - https://ifconfig.me

**If the two addresses match,** your router is receiving the public IP directly, and you can go ahead. **If they differ,** the KT modem and your router may be chained in a double-NAT setup. In that case, switch the modem to bridge mode, or also set up port forwarding on the modem.

> A semi-static IP can change if you reboot the modem or router, or if the connection is down for a long time. If access suddenly stops working, check your public IP first.

### 9-4. Finding and fixing your PC's internal IP

1. Run `cmd` from Windows search.
2. Type `ipconfig`.
3. Note the **IPv4 address** (for example, `192.168.0.10`) of the adapter you are using.

If the PC's internal IP changes, port forwarding will point at the wrong machine, so you need to **fix it in place.** According to the guide below, KT GiGA WiFi routers have no dedicated option for fixing an internal IP, so you leave part of the DHCP range unused and set the PC's IP manually. (The guide is in Korean.)

- How to fix an internal IP on a KT GiGA WiFi router: https://extrememanual.net/12155

### 9-5. Forwarding port 80 on the router

On the router admin screen, set it up like this:

- External port: 80
- Internal IP: the PC IP you found in 9-4 (for example, 192.168.0.10)
- Internal port: 80
- Protocol: TCP

The settings screen differs by router model. See these guides (all in Korean):

- How to set up port forwarding on a KT GiGA WiFi router: https://extrememanual.net/12144
- KT router port forwarding, a GiGA WiFi roundup: https://funissu.com/kt-router-port-forwarding/
- Why opening ports matters on home internet: https://yellowit.co.kr/it-review/%ea%b0%80%ec%a0%95%ec%9a%a9-%ec%9d%b8%ed%84%b0%eb%84%b7%ec%97%90%ec%84%9c-%ea%b0%9c%ec%9d%b8%ec%84%9c%eb%b2%84-%ec%97%b0%ea%b2%b0-%ed%8f%ac%ed%8a%b8%ec%b0%a8%eb%8b%a8-%ed%95%b4%ec%a0%9c%ec%99%80/

> **Never open port 3306 (MySQL/MariaDB).** There is no reason for anyone to reach the database from outside. Nothing besides port 80 (and 443 if needed) should be in your forwarding list.

### 9-6. Allowing Apache in Windows Firewall

If you allowed Apache in the firewall warning during XAMPP installation, this may already be done. Here is how to check:

1. Open **Windows Defender Firewall → Allow an app or feature through Windows Defender Firewall.**
2. Find **Apache HTTP Server** in the list (the entry whose path is `A:\xampp\apache\bin\httpd.exe`).
3. Check that both **Private** and **Public** are ticked. If it is missing, use "Change settings → Allow another app" to add `httpd.exe` from the path above.

This is one of the first things to suspect when outside access fails.

### 9-7. Setting the WordPress address (important)

WordPress **remembers the address from installation time** (`http://localhost/blog`) **as its own address.** If you leave it and connect from outside, your phone tries to reconnect to `localhost`, and **the page breaks or does not load.** (A phone's `localhost` is the phone itself.) There are two solutions.

**Method A. Change it to the public IP in the settings screen**

1. Admin screen → **Settings → General**
2. Change both the **WordPress Address (URL)** and the **Site Address (URL)** to `http://yourPublicIP/blog`
3. Save

After changing it, you may no longer be able to log in via `http://localhost/blog/`. Use the new address (`http://yourPublicIP/blog/wp-admin/`). If your public IP changes, you must change this address again, and with a wrong address you may be locked out of the admin screen. In that case, you can recover with the code in Method B.

**Method B. Make wp-config.php use whatever address you connected with (recommended for practice)**

In `A:\xampp\htdocs\blog\wp-config.php`, add the following two lines **above** the line `/* That's all, stop editing! */`.

```php
define( 'WP_HOME', 'http://' . $_SERVER['HTTP_HOST'] . '/blog' );
define( 'WP_SITEURL', 'http://' . $_SERVER['HTTP_HOST'] . '/blog' );
```

With this, WordPress uses exactly the address you typed in the address bar.

- Connecting by `localhost`, internal IP or public IP all work normally.
- You do not need to change anything if your public IP changes.
- The address fields in Settings → General become read-only.

> This approach trusts whatever address the visitor sends, so it is **for practice only.** After Part 2, when you connect a domain, switch back to a fixed address.

Depending on the router, testing the public IP from inside your own home Wi-Fi may not work. Always do the outside-access test with mobile data, as in the next section.

### 9-8. Testing from your phone

1. **Turn off your phone's Wi-Fi.**
2. With LTE/5G data on, open a browser.
3. **Type this address yourself:**

```
http://yourPublicIP/blog/
```

4. If the WordPress front page (with the sample post "Hello world!") appears, **you succeeded.**

It is normal for the browser to show "Not secure." That is because HTTPS is not applied yet. If the address automatically turns into `https://` and the page will not open, make sure you typed `http://` yourself.

### 9-9. Troubleshooting order

1. Is Apache **green (Running)** in the XAMPP Control Panel?
2. Does `http://internalIP/blog/` open on the same PC? (for example, `http://192.168.0.10/blog/`)
3. Does `http://internalIP/blog/` open from another device on the same Wi-Fi? (If not, suspect the firewall, 9-6)
4. Does the **internal IP** in your router's port forwarding match the PC's current IP?
5. Has your public IP changed? (check 9-3 again)
6. If the router's WAN IP differs from the "what is my IP" result, suspect double NAT
7. If the site opens but the layout is broken or you get redirected to `localhost`, see the address setting in 9-7
8. If port 80 seems blocked, set the external port to `8080`, connect it to internal port 80, and try `http://yourPublicIP:8080/blog/`
9. If that still fails, use **Cloudflare Tunnel**, which needs no port forwarding: https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/

ISP port policies can change, and home lines are often not products meant for running servers. In the material I found, there was no up-to-date confirmation of whether KT blocks port 80, only reports from people saying it was open. If you run this for commercial purposes, be sure to check KT's terms of service.

- KT Internet Service Terms of Use (2019, PDF, in Korean): https://m.corp.kt.com/attach/board/BS00000005/70/(%EC%9D%B4%EC%9A%A9%EC%95%BD%EA%B4%80%EC%A0%84%EB%AC%B8)%EC%9D%B8%ED%84%B0%EB%84%B7%EC%84%9C%EB%B9%84%EC%8A%A4%EC%9D%B4%EC%9A%A9%EC%95%BD%EA%B4%80_20190501.pdf
- KT fixed-IP service (Internet Office IP Pack) explained (in Korean): https://extrememanual.net/4499

### 9-10. Viewing the server's access log

If you have opened a server, you should be able to see who connected. Apache records every request in a file. In the XAMPP Control Panel, click **Logs → access.log** on the Apache row, or open this file in Notepad:

```
A:\xampp\apache\logs\access.log
```

Each line is one request. It contains the connecting IP, the time, the requested address and the response code. Besides the record of your own phone, you may see unfamiliar IPs knocking on addresses like `/wp-login.php`. Seeing with your own eyes that running a server means constantly receiving requests like these is an important lesson of this exercise. Errors are recorded in `error.log` in the same folder.

### 9-11. Keeping the PC on, and cleaning up

- **Turn off sleep:** In Settings → System → Power & sleep, stop the PC from going to sleep. If it sleeps, the site stops too.
- **Auto-start:** Run the XAMPP Control Panel as administrator and tick **Svc** to the left of Apache and MySQL to register them as Windows services. They will then start automatically after a reboot.
- **When you are done practicing:** Delete or disable the port forwarding rule on the router. There is no reason to keep it open while you are not using it.
- XAMPP is a package for development and practice. It is excellent for "practicing building a server," but its security is weak for running a real service. For a real public site, I recommend moving to a hosting service.

### 9-12. Chapter 9 summary checklist

- ☐ Set the root password, and match `config.inc.php` and `wp-config.php`
- ☐ (Recommended) Create a dedicated DB user for WordPress
- ☐ Clean up the `admin` account, use a strong password
- ☐ Compare the router's WAN IP with the "what is my IP" result
- ☐ Check and fix the PC's internal IP
- ☐ Forward port 80 on the router (never 3306)
- ☐ Allow Apache in Windows Firewall
- ☐ Set the WordPress address (Method A or B)
- ☐ Connect to `http://publicIP/blog/` from a phone with Wi-Fi off
- ☐ Check `access.log`
- ☐ Close the port forwarding when you are done practicing

---

## 10. Troubleshooting at a Glance

Find your symptom, then jump to the section that fixes it.

- **Apache shuts off right after starting**: another program is using port 80 or 443. → `netstat` check in 1-4, change the port
- **MySQL shuts off right after starting**: port 3306 conflict, or another MySQL is already installed. → 1-4
- **`http://localhost/blog/` shows "Not found"**: the files were placed one folder too deep. → 4-3, 4-4
- **"Error establishing a database connection" during setup**: MySQL is off, the DB does not exist, or an input value is wrong. → 5-3
- **Site shows a DB connection error after changing the password**: the password in `wp-config.php` is different. → 9-2
- **phpMyAdmin refuses access after changing the password**: `config.inc.php` still has the old value. → 9-2
- **On the phone, the page breaks or redirects to `localhost`**: the WordPress address is saved as `localhost`. → 9-7
- **The phone cannot connect at all**: suspect port forwarding, the firewall, double NAT or a blocked port. → 9-9
- **Outside access that worked yesterday suddenly fails**: your public IP changed. → 9-3
- **Cannot connect after rebooting the PC**: Apache and MySQL are off. → press Start again, or register Svc in 9-11
- **Only images in posts are missing from outside**: the images were saved with `localhost` addresses in the post body. → see below

**When only images are missing:** The address of an image in a post is recorded in the DB as the address in use when you saved the post. Images uploaded while connected via `localhost` may remain stored with addresses that cannot be opened from outside. Method B in 9-7 only changes the address you connect with; it does not fix addresses already stored inside posts. The simplest fix is to finish the outside-access setup, connect through that address and upload the images again. When moving a whole site, the migration plugin from chapter 8, which rewrites addresses automatically, handles this problem.

---

## 11. Glossary

- **localhost, 127.0.0.1**: the PC you are using, itself
- **Internal IP (private IP)**: an address that works only inside your router. The `192.168.x.x` form is common.
- **Public IP**: the address that points to you on the internet. The address seen from outside your router.
- **Semi-static IP**: in theory a dynamic IP, but one that rarely changes unless the equipment is turned off or the line is down for a long time
- **Port**: a number that distinguishes programs within one PC. For the web, usually HTTP 80 and HTTPS 443.
- **Port forwarding**: a setting that passes requests for a given port, arriving at the router, on to a specific program on your PC
- **Double NAT**: a state in which the modem and the router each translate addresses, so the router's WAN IP is not a public IP
- **DDNS**: a service that automatically updates your domain to point at your new IP whenever the IP changes (Part 2)
- **Apache**: the web server. Receives browser requests and responds.
- **PHP**: the programming language that runs WordPress
- **MariaDB**: the database that stores posts and settings. MySQL-compatible.
- **phpMyAdmin**: a tool for managing databases through a web screen
- **htdocs**: the folder Apache uses as the top-level folder of a website
- **wp-config.php**: the file containing WordPress's DB connection details and core settings
- **CMS**: software that lets you create posts and pages in an admin screen and displays them as a website. WordPress is the best-known example.
- **HTTP / HTTPS**: ways of communicating on the web. HTTPS is encrypted and shows a padlock in the address bar.

---

## 12. Coming Next: Part 2, Wrapping Up with a Domain and HTTPS

After chapter 9, you can reach the site at `http://publicIP/blog/`. Part 2 swaps that string of numbers for a **name (a domain)** and adds the padlock (HTTPS).

1. **Buy a domain** → solves the hard-to-remember numeric address
2. **Register an A record in DNS** (domain → your public IP) → connect by name
3. **Set up DDNS** → solves the domain breaking when your semi-static IP changes
4. **Lock WordPress's address to the domain** → tidies up the practice setting from Method B in 9-7
5. **Apply HTTPS** (for example, by putting Cloudflare in front) → solves admin logins traveling in plain text
6. **Security review** → login attempt limits, updates, automated backups
7. **Alternative: Cloudflare Tunnel** → a way that needs neither port forwarding nor a public IP

The fact that the server is still XAMPP on a home PC does not change. If you turn the PC off, the site goes off too, and the security burden stays with you. That is why Part 2 is the "wrap-up of the practice," and why it is worth thinking ahead about moving a real service to a hosting provider (the migration methods in chapter 8).

---

## 13. Reference Links

### Install tools and official docs

- XAMPP download: https://www.apachefriends.org/download.html
- WordPress.org download: https://wordpress.org/download/
- wp-config.php official docs: https://developer.wordpress.org/advanced-administration/wordpress/wp-config/
- All-in-One WP Migration plugin: https://wordpress.org/plugins/all-in-one-wp-migration/

### Addresses after installation (your own PC only)

- phpMyAdmin: http://localhost/phpmyadmin
- Admin screen: http://localhost/blog/wp-admin/
- Site front page: http://localhost/blog/

### Checking your public IP

- https://api.ipify.org
- https://ifconfig.me

### KT routers and opening ports (Korean-language resources)

- Port forwarding on a KT GiGA WiFi router: https://extrememanual.net/12144
- KT router port forwarding, a GiGA WiFi roundup: https://funissu.com/kt-router-port-forwarding/
- Fixing an internal IP on a KT GiGA WiFi router: https://extrememanual.net/12155
- Why opening ports matters on home internet: https://yellowit.co.kr/it-review/%ea%b0%80%ec%a0%95%ec%9a%a9-%ec%9d%b8%ed%84%b0%eb%84%b7%ec%97%90%ec%84%9c-%ea%b0%9c%ec%9d%b8%ec%84%9c%eb%b2%84-%ec%97%b0%ea%b2%b0-%ed%8f%ac%ed%8a%b8%ec%b0%a8%eb%8b%a8-%ed%95%b4%ec%a0%9c%ec%99%80/
- KT fixed-IP service (Internet Office IP Pack) explained: https://extrememanual.net/4499
- KT Internet Service Terms of Use (2019, PDF): https://m.corp.kt.com/attach/board/BS00000005/70/(%EC%9D%B4%EC%9A%A9%EC%95%BD%EA%B4%80%EC%A0%84%EB%AC%B8)%EC%9D%B8%ED%84%B0%EB%84%B7%EC%84%9C%EB%B9%84%EC%8A%A4%EC%9D%B4%EC%9A%A9%EC%95%BD%EA%B4%80_20190501.pdf

### Alternatives for going public (planned for Part 2)

- Cloudflare Tunnel docs: https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/
- ngrok: https://ngrok.com/

---

## 14. Part 1 Full Checklist

### Installation (chapters 1–6)

- ☐ Install XAMPP (avoid `Program Files`)
- ☐ Start Apache and MySQL (confirm green)
- ☐ Confirm http://localhost/phpmyadmin opens
- ☐ Download and unzip the WordPress zip
- ☐ Create the `wordpress` DB in phpMyAdmin (`utf8mb4_general_ci`)
- ☐ Copy **only the contents** into `htdocs\blog\`
- ☐ Go to http://localhost/blog/wp-admin/install.php
- ☐ Enter the DB details (root / empty password)
- ☐ Enter the site title and admin account, finish installing
- ☐ Log in to the admin screen, apply updates

### Outside access (chapter 9)

- ☐ Security preparation → check public IP → fix internal IP → port forwarding → firewall → address setting → phone access
- ☐ Close the port forwarding when you are done practicing

If you got this far, you **built a small server inside your own PC and reached it from the outside.** In Part 2, we will give this server a name (a domain) and a padlock (HTTPS).

*Note: The security guidance in this post is for a practice environment. Before opening anything to the outside, do the security preparation in 9-2 first, and do not log in as admin from outside until HTTPS is applied.*
