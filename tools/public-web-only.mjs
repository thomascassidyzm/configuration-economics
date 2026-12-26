#!/usr/bin/env node
// The researcher's page-opening guard (a Claude Code PreToolUse hook, set by wc-hats.mjs).
// It lets WebFetch open a public web page and refuses anything on this machine,
// the local network or the tailnet. Exit 0 allows, exit 2 refuses; any doubt refuses.
import { lookup } from 'node:dns/promises';
import { BlockList, isIP } from 'node:net';

const refuse = why => { console.error(`Refused: ${why}. Only public web pages can be opened.`); process.exit(2); };
process.on('uncaughtException', () => refuse('the address could not be checked'));
process.on('unhandledRejection', () => refuse('the address could not be checked'));

const inside = new BlockList();
for (const [net, bits] of [['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['224.0.0.0', 3]]) inside.addSubnet(net, bits, 'ipv4');

let raw = '';
for await (const d of process.stdin) raw += d;
const url = new URL(JSON.parse(raw).tool_input.url);
if (!/^https?:$/.test(url.protocol)) refuse('not a web address');
if (url.username || url.password || url.port) refuse('the address carries a login or a port');
const host = url.hostname.replace(/^\[|\]$/g, '').replace(/\.$/, '').toLowerCase();
if (isIP(host)) refuse('a bare number address');
if (!host.includes('.') || /\.(ts\.net|local|internal|localhost|lan|home|arpa)$/.test(host)) refuse('a private name');
const found = await lookup(host, { all: true });
if (!found.length) refuse('no such site');
for (const { address, family } of found) {
  // IPv6: only the ordinary public block, 2000::/3.
  if (family === 4 ? inside.check(address, 'ipv4') : !/^[23]/.test(address)) refuse('a private address');
}
process.exit(0);
