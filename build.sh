#!/bin/bash
# Builds, tests and simulates Last Seen with the Kotlin compiler that ships inside IntelliJ IDEA.
# Nothing is downloaded. Usage: ./build.sh [test] [lab] [web]   (no argument runs test and web)
set -euo pipefail
cd "$(dirname "$0")"

IDEA="${IDEA:-/Applications/IntelliJ IDEA.app/Contents}"
KOTLIN="${KOTLIN_HOME:-$IDEA/plugins/Kotlin/kotlinc}/lib"
JAVA="${JAVA_HOME:-$IDEA/jbr/Contents/Home}/bin/java"
[ -f "$KOTLIN/kotlin-compiler.jar" ] || { echo "Set IDEA or KOTLIN_HOME (looked in $KOTLIN)"; exit 1; }
[ -x "$JAVA" ] || JAVA=java
CP=""
for jar in "$KOTLIN"/*.jar; do case "$jar" in *sources*|*js*) ;; *) CP="$CP$jar:" ;; esac; done
compile() { "$JAVA" -Xmx1200m --enable-native-access=ALL-UNNAMED --sun-misc-unsafe-memory-access=allow -cp "$CP" "$@"; }

jvm() { # out classpath sources...
  local out="$1" cp="$2"; shift 2
  compile org.jetbrains.kotlin.cli.jvm.K2JVMCompiler -no-stdlib -no-reflect -Werror -jvm-target 17 \
    -cp "$KOTLIN/kotlin-stdlib.jar$cp" -d "$out" "$@"
}

engine() { jvm build/engine "" engine/src; }

run_test() {
  local junit="$IDEA/plugins/junit/lib/intellij.libraries.junit4.jar:$IDEA/plugins/junit/lib/intellij.libraries.hamcrest.jar"
  local libs="$KOTLIN/kotlin-test.jar:$KOTLIN/kotlin-test-junit.jar:$junit"
  jvm build/test ":build/engine:$libs" engine/test
  local names; names=$(grep -ho '^class [A-Za-z]*Test' engine/test/*.kt | sed 's/class /lastseen./')
  # shellcheck disable=SC2086
  "$JAVA" -cp "build/test:build/engine:$KOTLIN/kotlin-stdlib.jar:$libs" org.junit.runner.JUnitCore $names
}

run_lab() {
  jvm build/lab ":build/engine" lab/src
  "$JAVA" -cp "build/lab:build/engine:$KOTLIN/kotlin-stdlib.jar" lastseen.lab.LabKt
}

run_answers() { # for e2e/play.mjs
  local seed=12345
  { printf '{"seed":%s,"reads":' "$seed"; "$JAVA" -cp "build/lab:build/engine:$KOTLIN/kotlin-stdlib.jar" lastseen.lab.Answers "$seed"; printf '}'; } > build/answers.json
}

run_web() {
  local js="org.jetbrains.kotlin.cli.js.K2JSCompiler" std="$KOTLIN/kotlin-stdlib-js.klib"
  compile $js -Xir-produce-klib-file -libraries "$std" -ir-output-dir build/klib -ir-output-name last-seen -Werror engine/src web/src
  compile $js -Xir-produce-js -Xir-dce -Xir-minimized-member-names -module-kind plain -libraries "$std" \
    -Xinclude=build/klib/last-seen.klib -ir-output-dir build/js -ir-output-name last-seen
  rm -rf dist && mkdir dist
  cp -R site/. dist/ && cp build/js/last-seen.js dist/ && cp LICENSE dist/
  echo "dist/ is ready: open dist/index.html"
}

[ $# -gt 0 ] || set -- test web
mkdir -p build
case " $* " in *" test "* | *" lab "*) engine ;; esac
for task in "$@"; do "run_$task"; done
