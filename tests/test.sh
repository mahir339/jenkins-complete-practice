#!/usr/bin/env bash
set -euo pipefail

passed=0

run_test() {
    name="$1"
    shift

    if "$@"; then
        echo "PASS: $name"
        passed=$((passed + 1))
    else
        echo "FAIL: $name"
        exit 1
    fi
}

run_test "HTML file exists" test -f index.html
run_test "CSS file exists" test -f style.css
run_test "JavaScript file exists" test -f script.js
run_test "HTML references CSS" grep -q 'href="style.css"' index.html
run_test "HTML references JavaScript" grep -q 'src="script.js"' index.html

echo "-------------------------"
echo "$passed/5 tests passed"
