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
        /**
         * 灰色 (grey) 與 dim 的組合在 Windows 上會導致文字不可見，修復實作見下方
         */
        builder.hasGrey = self.hasGrey || true;
    }
    /**
     * 使用 `__proto__` 的原因：必須回傳函式，
     * 而沒有其他方法能建立不同原型 (prototype) 的函式
     */
    /** eslint-disable-line no-proto */
    builder.__proto__ = proto;
    return builder;
}
function applyStyle(self, args) {
    /**
     * 支援變數參數 (variadic arguments)；若僅有一個參數，則直接轉為字串
     */
    const argsLen = args.length;
    let str = String(args[0]);
    if (argsLen === 0) {
        return '';
    }
    if (argsLen > 1) {
        /**
         * 不要切片 (slice) `arguments`，這會阻礙 V8 最佳化
         */
        for (let a = 1; a < argsLen; a++) {
            str += ' ' + args[a];
        }
    }
    if (!self.enabled || self.level <= 0 || !str) {
        return self._empty ? '' : str;
    }
    /**
     * 在 Windows 的 cmd.exe 中，dim 變暗的灰色文字會變成不可見，
     * 見 https://github.com/chalk/chalk/issues/58
     * 若在 Windows 且處理的是灰色，則暫時將 dim 設為 noop
     */
    const originalDim = ansi_styles_1.default.dim.open;
    if (isSimpleWindowsTerm && self.hasGrey) {
        // @ts-ignore
        ansi_styles_1.default.dim.open = '';
    }
    for (const code of self._styles.slice().reverse()) {
        /**
         * 將字串中已存在的樣式實例替換為重新開啟的代碼，
         * 否則只有到該關閉代碼為止的部分會著色，其餘則保持素色
         */
        str = code.open + str.replace(code.closeRe, code.open) + code.close;
        /**
         * 在換行前關閉樣式、於下一行重新開啟，
         * 以修復 macOS 上的樣式溢出 (bleed) 問題
         * https://github.com/chalk/chalk/pull/92
         */
        str = str.replace(/\r?\n/g, `${code.close}$&${code.open}`);
    }
    /**
     * 若先前為避開 Windows 的暗色灰色問題而更動過，此處還原原本的 `dim` 設定
     */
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