"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyStyle = applyStyle;
const tslib_1 = require("tslib");
const ansi_styles_1 = tslib_1.__importDefault(require("ansi-styles"));
const chalk_1 = tslib_1.__importDefault(require("chalk"));
const STYLER = '_styles';
const IS_EMPTY = '_empty';
// const proto = Object.getPrototypeOf(chalk.reset);
const proto = Object.defineProperties(() => { }, Object.getPrototypeOf(chalk_1.default.reset));
// @ts-ignore
const isSimpleWindowsTerm = process.platform === 'win32' && !(process.env.TERM || '').toLowerCase().startsWith('xterm');
function build(self, _styles, _empty, key) {
    const builder = (...arguments_) => applyStyle(builder, arguments_);
    builder._styles = _styles;
    builder._empty = _empty;
    Object.defineProperty(builder, 'level', {
        enumerable: true,
        get() {
            return self.level;
        },
        set(level) {
            self.level = level;
        }
    });
    Object.defineProperty(builder, 'enabled', {
        enumerable: true,
        get() {
            return self.enabled;
        },
        set(enabled) {
            self.enabled = enabled;
        }
    });
    if (key === 'gray' || key === 'grey') {
        // See below for fix regarding invisible grey/dim combination on Windows
        builder.hasGrey = self.hasGrey || true;
    }
    // `__proto__` is used because we must return a function, but there is
    // no way to create a function with a different prototype
    builder.__proto__ = proto; // eslint-disable-line no-proto
    return builder;
}
function applyStyle(self, args) {
    // Support varags, but simply cast to string in case there's only one arg
    const argsLen = args.length;
    let str = String(args[0]);
    if (argsLen === 0) {
        return '';
    }
    if (argsLen > 1) {
        // Don't slice `arguments`, it prevents V8 optimizations
        for (let a = 1; a < argsLen; a++) {
            str += ' ' + args[a];
        }
    }
    if (!self.enabled || self.level <= 0 || !str) {
        return self._empty ? '' : str;
    }
    // Turns out that on Windows dimmed gray text becomes invisible in cmd.exe,
    // see https://github.com/chalk/chalk/issues/58
    // If we're on Windows and we're dealing with a gray color, temporarily make 'dim' a noop.
    const originalDim = ansi_styles_1.default.dim.open;
    if (isSimpleWindowsTerm && self.hasGrey) {
        // @ts-ignore
        ansi_styles_1.default.dim.open = '';
    }
    for (const code of self._styles.slice().reverse()) {
        // Replace any instances already present with a re-opening code
        // otherwise only the part of the string until said closing code
        // will be colored, and the rest will simply be 'plain'.
        str = code.open + str.replace(code.closeRe, code.open) + code.close;
        // Close the styling before a linebreak and reopen
        // after next line to fix a bleed issue on macOS
        // https://github.com/chalk/chalk/pull/92
        str = str.replace(/\r?\n/g, `${code.close}$&${code.open}`);
    }
    // Reset the original `dim` if we changed it to work around the Windows dimmed gray issue
    // @ts-ignore
    ansi_styles_1.default.dim.open = originalDim;
    return str;
}
function stringEncaseCRLFWithFirstIndex(string, prefix, postfix, index) {
    let endIndex = 0;
    let returnValue = '';
    do {
        const gotCR = string[index - 1] === '\r';
        returnValue += string.slice(endIndex, (gotCR ? index - 1 : index)) + prefix + (gotCR ? '\r\n' : '\n') + postfix;
        endIndex = index + 1;
        index = string.indexOf('\n', endIndex);
    } while (index !== -1);
    returnValue += string.slice(endIndex);
    return returnValue;
}
//# sourceMappingURL=chalk-core.js.map