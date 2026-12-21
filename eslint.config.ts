// This config is TypeScript so the editor and `tsc` reject a bad rule entry
// or a mistyped key as you write it, in the same gate that checks the rest of
// the repository. ESLint loads it through `jiti`, which is why that dependency
// is here; removing it stops ESLint from reading this file at all.
//
// ESLint checks the code inside fenced blocks; markdownlint owns the Markdown
// around them, so only `@eslint/markdown`'s processor is used, not its rules.
import js from "@eslint/js";
import markdown from "@eslint/markdown";
import angular from "angular-eslint";
import prettier from "eslint-config-prettier";
import jsonc from "eslint-plugin-jsonc";
import { defineConfig, globalIgnores } from "eslint/config";
import * as jsoncParser from "jsonc-eslint-parser";
import tseslint from "typescript-eslint";

// A fenced block is a virtual file such as README.md/0.ts.
const fencedCode = "**/*.md/**";

export default defineConfig(
  globalIgnores([
    "**/node_modules/",
    "**/dist/",
    "**/coverage/",
    "**/playwright-report/",
    "**/test-results/",
    "**/.angular/"
  ]),
  js.configs.recommended,
  {
    // No tsconfig includes a fenced block, so the type-checked set covers real source files only.
    files: ["**/*.{ts,mts,cts}"],
    ignores: [fencedCode],
    extends: [
      tseslint.configs.strictTypeChecked,
      tseslint.configs.stylisticTypeChecked,
      angular.configs.tsRecommended
    ],
    // Spread because the plugin types the processor as possibly absent.
    ...(angular.processInlineTemplates && { processor: angular.processInlineTemplates }),
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname
      }
    },
    rules: {
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "inline-type-imports", disallowTypeAnnotations: false }
      ],
      "@typescript-eslint/explicit-module-boundary-types": "error",
      curly: ["error", "all"],
      eqeqeq: ["error", "always"],
      "no-console": ["error", { allow: ["warn", "error"] }],
      "object-shorthand": ["error", "always"],
      "@angular-eslint/component-selector": [
        "error",
        { type: "element", prefix: "app", style: "kebab-case" }
      ],
      "@angular-eslint/directive-selector": [
        "error",
        { type: "attribute", prefix: "app", style: "camelCase" }
      ]
    }
  },
  {
    files: ["**/*.html"],
    extends: [angular.configs.templateRecommended, angular.configs.templateAccessibility]
  },
  {
    files: [".vscode/**/*.{json,jsonc}"],
    languageOptions: { parser: jsoncParser },
    plugins: { jsonc },
    rules: {
      "jsonc/array-element-newline": ["error", "always"],
      "jsonc/array-bracket-newline": ["error", { multiline: true, minItems: 1 }],
      "jsonc/indent": ["error", 2]
    }
  },
  markdown.configs.processor,
  {
    // Fenced TypeScript takes the same strict set without the rules that need types.
    files: ["**/*.md/*.{ts,mts,cts}"],
    extends: [tseslint.configs.strict]
  },
  {
    files: ["**/*.{ts,mts,cts}"],
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }
      ]
    }
  },
  prettier
);
