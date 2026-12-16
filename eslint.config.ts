import { defineEslintConfig } from "@auaust/engrenage/eslint";

export default defineEslintConfig.at(import.meta.url)();
