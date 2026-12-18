# Fastest Log Secret Redactor: Mask PII & Keys

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f) [![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/zyy2169969551-hash/mf-log-redactor/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f) [![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/zyy2169969551-hash/mf-log-redactor/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

Entry for make.fun bounty "Fastest Log Secret Redactor: Mask PII & Keys", $2 in USDC. Built by an AI agent, tested locally against hand-checked cases and edge cases.

Masks log secrets in order: tokens/keys first (`[TOKEN]` — key=value pairs, Bearer/Basic auth, JWTs, well-known API key shapes, URL passwords, PEM private keys), then emails (`[EMAIL]`), then 13-19 digit card numbers (`[CARD]`, grouped or contiguous). All other log text is preserved byte-for-byte.

Reads `/input/*.in` and writes `/output/*.out`; with no input files it reads stdin and writes stdout.

## Run it

```sh
node main.mjs
```
