# Schema markup generator by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/schema-markup-generator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Build Article JSON-LD from a headline, author and canonical URL. The demo works entirely in your browser and includes a downloadable result.

![Schema markup generator with example inputs and output](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20schema-markup-generator) and mention `schema-markup-generator`.

## Try the example

Edit the headline, switch the author type and enter your article URL. Remove the optional date to omit it from the JSON. Select **Save JSON** for the standalone data file.

This generator covers a small set of [Schema.org Article](https://schema.org/Article) properties. To use the result in HTML, place the JSON inside a script element with type `application/ld+json`. Its content should describe the article on that page.

Use facts that match the visible article. This example does not validate rich result eligibility. The demo never crawls a URL or sends your data to an external service.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/schema-markup-generator/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("Maps","Trail Club","Organization","https://trail.example/").data["@type"]); // "Article"
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
