# [Keyword tools](index.html)

[**Browse all 40 tools**](https://superapplets.github.io/) · [Duplicate keyword remover](https://superapplets.github.io/keyword-deduplicator/) · [Repeated phrase finder](https://superapplets.github.io/phrase-counter/)

**Remove duplicates** · **Find repeated phrases**

One keyword per line. Ignore case and extra spaces, keeping the first spelling. Phrase counts show how many lines contain each consecutive word pair.

Open [index.html](index.html) on GitHub, choose **Download raw file**, then open the saved file in your browser. The example loads automatically. Replace it with your own input to see the result. Processing stays in the tab.

The sample produces three unique keywords. The pair “pizza delivery” occurs on four lines because the phrase report includes duplicates.

Built by [Tara Swain](https://github.com/taraswain).

## Development

Open the HTML directly in a modern browser. Run `node checks.mjs` from the repository root with Node 20 or newer. No installation is required. Tests read the actual inline transformation functions from the HTML.

Input is limited to 200,000 characters. Processing is local and the tools do not save input. Use only synthetic samples in bug reports. Include your browser, steps, expected result and actual result.

The tool code is available under the MIT license.
