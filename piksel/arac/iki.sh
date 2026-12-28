#!/bin/bash
# iki testi birlikte koşar: arac/iki.sh <klasör>
cd "$(dirname "$0")/.."; for f in *.js; do node --check $f 2>&1 | head -5 | cut -c1-400; done; [ -n "$(node --check oyun.js 2>&1)" ] && exit 1
timeout 60 node arac/test.js $1 > $1/t1.log 2>&1 & timeout 60 node arac/test2.js $1 > $1/t2.log 2>&1 & wait; for t in 1 2; do grep -v ^ok $1/t$t.log | cut -c1-300 | head -14; done
