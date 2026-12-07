import "@testing-library/jest-dom/vitest";

// Storybook 11's addon-vitest applies the project annotations itself — ./preview plus the
// previews of the addons registered in .storybook/main — so setProjectAnnotations must not
// be called here. See MIGRATION.md#vitest-addon-setprojectannotations-must-not-be-called-in-setup-files
