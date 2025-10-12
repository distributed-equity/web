import gulp from "gulp";
import postcss from "gulp-postcss";
import cleanCSS from "gulp-clean-css";
import rename from "gulp-rename";
import terser from "gulp-terser";
import autoprefixer from "autoprefixer";
import cssnano from "cssnano";
import tailwind from "@tailwindcss/postcss";
import header from "gulp-header";

const paths = {
  css: { src: "app/globals.css", dest: "public/css" },
  js:  { src: "app/**/*.js",     dest: "public/js"  },
};

// 🏷️ Distributed Equity License Banner
const licenseBanner = `/*!
 * Distributed Equity License v1.0
 * https://distributed-equity.org/license
 *
 * {{DEL:quotable trainable summarizable}}
 * author: Kevin Ryan
 * copyright_holder: DistributedEquity.org
 * license_uri: https://github.com/distributed-equity/licence/blob/main/del-v1.0.md
 * version: 1.0
 * signed: Block #0000000001
 * {{/DEL:quotable}}
 */
`;

// ---- CSS TASK ----
export function css() {
  return gulp
    .src(paths.css.src)
    .pipe(postcss([
      tailwind(),
      autoprefixer(),
      cssnano(),
    ]))
    .pipe(cleanCSS())
    .pipe(header(licenseBanner))        // 🏷️ Inject license banner
    .pipe(rename({ suffix: ".min" }))
    .pipe(gulp.dest(paths.css.dest));
}

// ---- JS TASK ----
export function js() {
  return gulp
    .src(paths.js.src)
    .pipe(terser())
    .pipe(header(licenseBanner))        // 🏷️ Inject license banner
    .pipe(rename({ suffix: ".min" }))
    .pipe(gulp.dest(paths.js.dest));
}

// ---- WATCH ----
export function watch() {
  gulp.watch("app/**/*.css", css);
  gulp.watch("app/**/*.js", js);
}

// ---- DEFAULT ----
export const build = gulp.series(css, js);
export default build;
