import { defineConfig } from "@auaust/engrenage/config";
import { apis } from "@auaust/engrenage/eslint/roles";
import {
  adapters,
  constants,
  operations,
  ports,
  services,
  types,
  utils,
} from "@auaust/engrenage/roles";

export default defineConfig({
  preset: "library",
  environments: {
    src: {
      execution: {
        syntax: "2026-11",
      },
    },
  },
  src: {
    structure: {
      purpose: "The published library, within the Compass.",
    },
    roles: [
      constants({
        collected: true,
        subpath: false,
        effects: "confined",
      }),
      types({
        public: true,
        collected: true,
      }),
      utils({
        public: true,
        collected: true,
      }),
      apis({
        collected: true,
      }),
      operations({
        public: true,
        collected: true,
      }),
      ports({
        collected: true,
      }),
      adapters({
        effects: "confined",
        collected: true,
      }),
      services({
        effects: "confined",
      }),
    ],
  },
  tests: {
    structure: {
      purpose: "Behavior tests of the library, run against source and build.",
    },
    mirror: true,
  },
  tooling: {
    dirs: ["."],
  },
  agents: {
    preferred: ["claude"],
    attribution: false,
    compass: "jaune provides the generic computation and handling a color needs as a raw value, in the forms its runtime environments express colors in, so that code using colors for any purpose can rely on it for their color side.",
  },
});
