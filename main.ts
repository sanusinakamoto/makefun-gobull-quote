import { copyFileSync, mkdirSync } from 'node:fs';
const botDirectory = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDirectory, { recursive: true });
copyFileSync(botDirectory + '/POSTS.json', outputDirectory + '/POSTS.json');
