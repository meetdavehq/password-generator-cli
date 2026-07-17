# password-generator-cli

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D18-339933?logo=node.js&logoColor=white)](#)
[![Build100](https://img.shields.io/badge/Build100-%2321-blue)](#)

> **Real security DX tool:** generate strong passwords with `crypto.randomBytes` (not `Math.random`). Offline CLI, zero dependencies.

---

## Overview

```bash
node bin/pwgen.js --length=20 --symbols
```

## Problem statement

People use weak online generators or `Math.random`. Apps need a local CSPRNG password tool for bootstrapping `.env` secrets.

## Features

- Cryptographic RNG + unbiased index sampling  
- Guarantees at least one char from each enabled set  
- `--symbols`, `--exclude-ambiguous`, `--count`, `--json`  

## Installation

```bash
git clone https://github.com/meetdavehq/password-generator-cli.git
cd password-generator-cli
node bin/pwgen.js --length=24 --symbols
```

## Usage

```bash
node bin/pwgen.js
node bin/pwgen.js --length=32 --symbols --count=3
node bin/pwgen.js --exclude-ambiguous --json
```

## API Reference

`generatePassword(opts)` · `estimateEntropyBits(length, alphabetSize)`

## Folder structure

```
password-generator-cli/
├── bin/pwgen.js
├── src/generate.js
└── tests/
```

## License

MIT

## SEO keywords

secure password generator cli, crypto random password node, generate env secret

## Credits

Build100 project #21.


## Author

Built by **Dave** ([@meetdavehq](https://github.com/meetdavehq)) as part of the Build100 challenge.

- Portfolio: [meetdave.space](https://meetdave.space)
- GitHub: [github.com/meetdavehq](https://github.com/meetdavehq)
- Email: olumefundavid@gmail.com


---

**Build100 project #21** · Beginner · Node · v1.0.0
