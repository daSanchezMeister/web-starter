import * as esbuild from "npm:esbuild";
import postcssPlugin from "npm:esbuild-postcss";
import autoprefixer from "npm:autoprefixer";

await esbuild.build({
	entryPoints: ["css/index.css"],
	outfile: "dist/styles.css",
	bundle: true,
	sourcemap: true,
	minify: true,
	// target: "safari4",
	plugins: [
		postcssPlugin({
			plugins: [autoprefixer],
		}),
	],
});

esbuild.stop();
console.log("✅ CSS build!");