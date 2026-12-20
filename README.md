![Bindly — Custom quick chat for Rocket League](.github/bindly.svg)

<p align="center">
  <a href="https://a-adum.github.io/"><strong>Visit the website</strong></a> &nbsp; · &nbsp;
  <a href="https://a-adum.github.io/#demo">Try the wheel</a> &nbsp; · &nbsp;
  <a href="https://a-adum.github.io/#packs">Browse chat packs</a>
</p>

## Try a quick chat

Pick a wheel and tap a segment, or hold <kbd>Space</kbd>, aim with the arrow keys, and release. The preview stays in your browser. Nothing goes to Rocket League.

## Use a pack in the desktop app

1. Download a [chat pack](packs/) ending in `.chatterpack.json`.
2. Open **Profiles → Import pack** and select the file.
3. Edit the new profile to make the messages your own.

<details>
<summary><strong>Run the site locally</strong></summary>

Serve this folder over HTTP so the browser can load the pack files and search the guides. No build step or package install is needed.

```sh
python -m http.server 8080
```

Open [localhost:8080](http://localhost:8080/). Keep the directory structure intact when deploying to a static host.

</details>

---

Independent project, not affiliated with Psyonix or Epic Games.
