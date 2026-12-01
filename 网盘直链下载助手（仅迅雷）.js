// ==UserScript==
// @name              网盘直链下载助手（仅迅雷）
// @namespace         https://github.com/syhyz1990/baiduyun
// @version           6.2.7
// @author            GreasyFork
// @description       仅支持迅雷云盘。按钮稳定插入到「添加」按钮前面，支持批量获取直链，配合 IDM、Aria2 等工具下载。
// @license           AGPL-3.0-or-later
// @homepage          https://www.youxiaohou.com/install.html
// @supportURL        https://github.com/syhyz1990/baiduyun
// @match             *://pan.xunlei.com/*
// @require           https://unpkg.com/jquery@3.7.0/dist/jquery.min.js
// @require           https://unpkg.com/sweetalert2@10.16.6/dist/sweetalert2.all.min.js
// @connect           xunlei.com
// @connect           youxiaohou.com
// @connect           *
// @run-at            document-idle
// @grant             unsafeWindow
// @grant             GM_xmlhttpRequest
// @grant             GM_setClipboard
// @grant             GM_setValue
// @grant             GM_getValue
// @grant             GM_deleteValue
// @grant             GM_openInTab
// @grant             GM_info
// @grant             GM_registerMenuCommand
// @grant             window.close
// @icon              data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBkPSJNMTAzLjYgMTA3LjRjMy41LTIuMiA4LjktNi4xIDEzLjgtMTIuNXM3LjMtMTIuNSA4LjUtMTYuNWMuNS0xLjcgMi4yLTcuNSAyLjItMTQuNyAwLTEwLjEtMy4zLTI1LjEtMTUuNC0zNi44LTE0LjUtMTQtMzIuMS0xNC4zLTM1LjctMTQuMy04IDAtMTUuNyAxLjktMjIuNiA1LjJDNDQgMjMgMzUuNyAzMS40IDMwLjggNDEuN2MtMS4zIDIuOC00IDQuNy03LjEgNS00IC4zLTcuNSA0LjQtOC45IDkuNi0uNSAxLjktMS42IDMuNS0zLjEgNC43QzQuNCA2Ni44IDAgNzUuNyAwIDg1YzAgNi44IDIuMyAxMy4xIDYuMSAxOC4yIDUuNSA3LjQgMTQuMiAxMi4yIDI0IDEyLjJoNDcuMWM0LjQgMCAxMS0uNSAxOC4zLTMuNSAzLjItMS40IDUuOS0zIDguMS00LjV6IiBmaWxsPSIjNDQ0Ii8+PHBhdGggZD0iTTExOS44IDY0LjNjLjEtMTcuMS0xMC40LTI4LTEyLjUtMzAuMUM5NSAyMi4xIDc5LjkgMjEuOCA3Ni45IDIxLjhjLTE3LjYgMC0zMy4zIDEwLjUtMzkuOSAyNi43LS42IDEuMy0xLjggMi4zLTMuNCAyLjNoLS40Yy01LjggMC0xMC42IDQuOC0xMC42IDEwLjd2LjVjMCAxLjQtLjggMi42LTEuOSAzLjNDMTMuNCA2OSA4LjggNzYuOCA4LjggODVjMCAxMi4yIDkuOSAyMi4zIDIyLjIgMjIuM2g0NS4yYzMuNi0uMSAxNy42LS45IDI5LjYtMTIgMi45LTIuOCAxMy45LTEzLjcgMTQtMzF6IiBmaWxsPSIjMTM5N2Q4Ii8+PHBhdGggZD0iTTExMC44IDU3LjRsLjIgMy4zYzAgMS4zLTEuMSAyLjQtMi4zIDIuNC0xLjMgMC0yLjMtMS4xLTIuMy0yLjRsLS4xLTIuOHYtLjNjMC0xLjIuOS0yLjIgMi4xLTIuM2guM2MuNyAwIDEuMy4zIDEuNy43LS4yLjEuMy41LjQgMS40em0tMy4zLTEwLjNjMCAxLjItMSAyLjMtMi4yIDIuM2gtLjFjLS44IDAtMS42LS41LTItMS4yLTQuNi04LjMtMTMuMy0xMy41LTIyLjgtMTMuNS0xLjIgMC0yLjMtMS0yLjMtMi4ydi0uMWMwLTEuMiAxLTIuMyAyLjItMi4zaC4xYTMwLjM3IDMwLjM3IDAgMCAxIDE1LjggNC40YzQuNiAyLjggOC40IDYuOCAxMS4xIDExLjUuMS4zLjIuNy4yIDEuMXpNODguMyA3My44TDczLjUgOTMuMmMtMS41IDEuOS0zLjUgMy4xLTUuNyAzLjVoLS4yYy0uNC4xLS44LjEtMS4yLjEtLjYgMC0xLjEtLjEtMS42LS4yLTIuMi0uNC00LjItMS43LTUuNi0zLjVMNDQuMyA3My45Yy0yLTIuNi0yLjUtNS40LTEuNC03LjcuMS0uMS4xLS4yLjItLjIgMS4yLTIgMy41LTMuMiA2LjQtMy4yaDYuNnYtNS43YzAtNi44IDQuNy0xMiAxMC45LTEyIDQuOCAwIDguNSAyLjYgMTAuMyA3LjIuNSAxLjMtLjIgMi43LTEuNSAzLjJzLTIuOC0uMS0zLjMtMS40Yy0xLjEtMi43LTIuOS00LTUuNS00LTMuNSAwLTYgMy02IDd2OC4xYzAgLjUtLjIgMS0uNiAxLjQtLjYuNy0xLjcgMS4xLTIuNiAxLjFoLTguNGMtMS4zIDAtMiAuNC0yLjEuNy0uMi40IDAgMS4zLjkgMi40TDYzLjEgOTBjLjkgMS4yIDIuMSAxLjggMy4zIDEuOHMyLjMtLjYgMy4xLTEuN2wxNC44LTE5LjNjLjktMS4xIDEuMS0yIC45LTIuNC0uMi0uMy0uOS0uNy0yLjEtLjdoLTcuNmMtLjkgMC0xLjctLjUtMi4xLTEuMi0uMy0uNC0uNC0uOC0uNC0xLjMgMC0xLjQgMS4xLTIuNSAyLjUtMi41aDcuNmMzLjEgMCA1LjUgMS4zIDYuNiAzLjVsLjMuN2MuNyAyLjEuMSA0LjYtMS43IDYuOXoiIGZpbGw9IiM0NDQiLz48L3N2Zz4=
// ==/UserScript==

(function () {
    'use strict';

    let pt = '', selectList = [], mode = '', width = 800, pan = {}, color = '',
        doc = $(document);
    const scriptInfo = GM_info.script;
    const version = scriptInfo.version;
    const author = scriptInfo.author;

    const customClass = {
        popup: 'pl-popup',
        header: 'pl-header',
        title: 'pl-title',
        closeButton: 'pl-close',
        content: 'pl-content',
        input: 'pl-input',
        footer: 'pl-footer'
    };

    const terminalType = {
        wc: "Windows CMD",
        wp: "Windows PowerShell",
        lt: "Linux 终端",
        ls: "Linux Shell",
        mt: "MacOS 终端",
    };

    let toast = Swal.mixin({
        toast: true,
        position: 'top',
        showConfirmButton: false,
        timer: 3500,
        timerProgressBar: false,
        didOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer);
            toast.addEventListener('mouseleave', Swal.resumeTimer);
        }
    });

    const message = {
        success: (text) => toast.fire({title: text, icon: 'success'}),
        error: (text) => toast.fire({title: text, icon: 'error'}),
        warning: (text) => toast.fire({title: text, icon: 'warning'}),
        info: (text) => toast.fire({title: text, icon: 'info'}),
        question: (text) => toast.fire({title: text, icon: 'question'})
    };

    let base = {
        isType(obj) {
            return Object.prototype.toString.call(obj).replace(/^\[object (.+)\]$/, '$1').toLowerCase();
        },
        getValue(name) {
            return GM_getValue(name);
        },
        setValue(name, value) {
            GM_setValue(name, value);
        },
        deleteValue(name) {
            GM_deleteValue(name);
        },
        getStorage(key) {
            try {
                return JSON.parse(localStorage.getItem(key));
            } catch (e) {
                return localStorage.getItem(key);
            }
        },
        setStorage(key, value) {
            if (this.isType(value) === 'object' || this.isType(value) === 'array') {
                return localStorage.setItem(key, JSON.stringify(value));
            }
            return localStorage.setItem(key, value);
        },
        setClipboard(text) {
            GM_setClipboard(text, 'text');
        },
        e(str) {
            return btoa(unescape(encodeURIComponent(str)));
        },
        d(str) {
            return decodeURIComponent(escape(atob(str)));
        },
        sizeFormat(value) {
            if (value === +value) {
                let unit = ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
                let index = Math.floor(Math.log(value) / Math.log(1024));
                let size = value / Math.pow(1024, index);
                size = size.toFixed(1);
                return size + unit[index];
            }
            return '';
        },
        fixFilename(name) {
            return name.replace(/[!?&|`"'*\/:<>\\]/g, '_');
        },
        post(url, data, headers, type) {
            if (this.isType(data) === 'object') {
                data = JSON.stringify(data);
            }
            return new Promise((resolve, reject) => {
                GM_xmlhttpRequest({
                    method: "POST", url, headers, data,
                    responseType: type || 'json',
                    onload: (res) => {
                        type === 'blob' ? resolve(res) : resolve(res.response || res.responseText);
                    },
                    onerror: (err) => reject(err),
                });
            });
        },
        get(url, headers, type) {
            return new Promise((resolve, reject) => {
                GM_xmlhttpRequest({
                    method: "GET", url, headers,
                    responseType: type || 'json',
                    onload: (res) => resolve(res.response || res.responseText),
                    onerror: (err) => reject(err),
                });
            });
        },
        addStyle(id, tag, css) {
            tag = tag || 'style';
            let styleDom = document.getElementById(id);
            if (styleDom) return;
            let style = document.createElement(tag);
            style.rel = 'stylesheet';
            style.id = id;
            tag === 'style' ? style.innerHTML = css : style.href = css;
            document.getElementsByTagName('head')[0].appendChild(style);
        },
        sleep(time) {
            return new Promise(resolve => setTimeout(resolve, time));
        },
        getMirrorList(link, mirror, thread = 2) {
            let host = new URL(link).host;
            let mirrors = [];
            for (let i = 0; i < mirror.length; i++) {
                for (let j = 0; j < thread; j++) {
                    mirrors.push(link.replace(host, mirror[i]) + '&'.repeat(j));
                }
            }
            return mirrors.join('\n');
        },
        initDefaultConfig() {
            let value = [
                {name: 'setting_rpc_domain', value: 'http://localhost'},
                {name: 'setting_rpc_port', value: '16800'},
                {name: 'setting_rpc_path', value: '/jsonrpc'},
                {name: 'setting_rpc_token', value: ''},
                {name: 'setting_rpc_dir', value: 'D:'},
                {name: 'setting_terminal_type', value: 'wc'},
                {name: 'setting_theme_color', value: '#3f85ff'},
                {name: 'setting_init_code', value: ''},
                {name: 'license', value: ''}
            ];
            value.forEach((v) => {
                base.getValue(v.name) === undefined && base.setValue(v.name, v.value);
            });
        },
        showSetting() {
            let dom = '', btn = '',
                colorList = ['#3f85ff', '#09AAFF', '#cc3235', '#526efa', '#518c17', '#ed944b', '#f969a5'];
            dom += `<label class="pl-setting-label"><div class="pl-label">RPC主机</div><input type="text" placeholder="主机地址，需带上http(s)://" class="pl-input listener-domain" value="${base.getValue('setting_rpc_domain')}"></label>`;
            dom += `<label class="pl-setting-label"><div class="pl-label">RPC端口</div><input type="text" placeholder="端口号，例如：Motrix为16800" class="pl-input listener-port" value="${base.getValue('setting_rpc_port')}"></label>`;
            dom += `<label class="pl-setting-label"><div class="pl-label">RPC路径</div><input type="text" placeholder="路径，默认为/jsonrpc" class="pl-input listener-path" value="${base.getValue('setting_rpc_path')}"></label>`;
            dom += `<label class="pl-setting-label"><div class="pl-label">RPC密钥</div><input type="text" placeholder="无密钥无需填写" class="pl-input listener-token" value="${base.getValue('setting_rpc_token')}"></label>`;
            dom += `<label class="pl-setting-label"><div class="pl-label">保存路径</div><input type="text" placeholder="文件下载后保存路径，例如：D:" class="pl-input listener-dir" value="${base.getValue('setting_rpc_dir')}"></label>`;
            colorList.forEach((v) => {
                btn += `<div data-color="${v}" style="background:${v};border:1px solid ${v}" class="pl-color-box listener-color ${v === base.getValue('setting_theme_color') ? 'checked' : ''}"></div>`;
            });
            dom += `<label class="pl-setting-label"><div class="pl-label">终端类型</div><select class="pl-input listener-terminal">`;
            Object.keys(terminalType).forEach(k => {
                dom += `<option value="${k}" ${base.getValue('setting_terminal_type') === k ? 'selected' : ''}>${terminalType[k]}</option>`;
            });
            dom += `</select></label>`;
            dom += `<label class="pl-setting-label"><div class="pl-label">主题颜色</div><div class="pl-color">${btn}</div></label>`;
            dom = '<div>' + dom + '</div>';

            Swal.fire({
                title: '助手配置',
                html: dom,
                icon: 'info',
                showCloseButton: true,
                showConfirmButton: false,
                footer: pan.footer || '',
            }).then(() => {
                message.success('设置成功！');
                history.go(0);
            });

            doc.on('click', '.listener-color', (e) => {
                base.setValue('setting_theme_color', e.target.dataset.color);
                message.success('设置成功！');
                history.go(0);
            });
            doc.on('input', '.listener-domain', (e) => base.setValue('setting_rpc_domain', e.target.value));
            doc.on('input', '.listener-port', (e) => base.setValue('setting_rpc_port', e.target.value));
            doc.on('input', '.listener-path', (e) => base.setValue('setting_rpc_path', e.target.value));
            doc.on('input', '.listener-token', (e) => base.setValue('setting_rpc_token', e.target.value));
            doc.on('input', '.listener-dir', (e) => base.setValue('setting_rpc_dir', e.target.value));
            doc.on('change', '.listener-terminal', (e) => base.setValue('setting_terminal_type', e.target.value));
        },
        registerMenuCommand() {
            GM_registerMenuCommand('⚙️ 设置', () => this.showSetting());
            GM_registerMenuCommand('重新插入下载助手按钮', () => xunlei.tryInsertButton());
        },
        createTip() {
            $('body').append('<div class="pl-tooltip"></div>');
            doc.on('mouseenter mouseleave', '.listener-tip', (e) => {
                if (e.type === 'mouseenter') {
                    let filename = e.currentTarget.innerText;
                    let size = e.currentTarget.dataset.size;
                    let tip = `${filename}<span style="margin-left:10px;color:#f56c6c;">${size}</span>`;
                    $(e.currentTarget).css({opacity: '0.5'});
                    $('.pl-tooltip').html(tip).css({
                        left: e.pageX + 10 + 'px',
                        top: e.pageY - e.currentTarget.offsetTop > 14 ? e.pageY + 'px' : e.pageY + 20 + 'px'
                    }).show();
                } else {
                    $(e.currentTarget).css({opacity: '1'});
                    $('.pl-tooltip').hide(0);
                }
            });
        },
        createLoading() {
            return $('<div class="pl-loading"><div class="pl-loading-box"><div><div></div><div></div></div></div></div>');
        },
        createDownloadIframe() {
            let $div = $('<div style="padding:0;margin:0;display:block"></div>');
            let $iframe = $('<iframe src="javascript:;" id="downloadIframe" style="display:none"></iframe>');
            $div.append($iframe);
            $('body').append($div);
        },
        addPanLinkerStyle() {
            color = base.getValue('setting_theme_color') || '#3f85ff';
            let css = `
            .swal2-popup { font-size: 16px !important; }
            .pl-popup { font-size: 12px !important; }
            .pl-popup a { color: ${color} !important; }
            .pl-header { padding: 0!important; align-items: flex-start!important; border-bottom: 1px solid #eee!important; margin: 0 0 10px!important; padding: 0 0 5px!important; }
            .pl-title { font-size: 16px!important; line-height: 1!important; white-space: nowrap!important; text-overflow: ellipsis!important; }
            .pl-content { padding: 0 !important; font-size: 12px!important; }
            .pl-main { max-height: 400px; overflow-y: scroll; }
            .pl-footer { font-size: 12px!important; justify-content: flex-start!important; margin: 10px 0 0!important; padding: 5px 0 0!important; color: #f56c6c!important; }
            .pl-item { display: flex; align-items: center; line-height: 22px; }
            .pl-item-name { flex: 0 0 150px; text-align: left; margin-right: 10px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; cursor: default; }
            .pl-item-link { flex: 1; overflow: hidden; text-align: left; white-space: nowrap; text-overflow: ellipsis; cursor: pointer; }
            .pl-item-btn { background: ${color}; padding: 4px 5px; border-radius: 3px; line-height: 1; cursor: pointer; color: #fff; margin-left: 6px; flex: 0 0 auto; }
            .pl-btn-primary { background: ${color}; border: 0; border-radius: 4px; color: #fff; cursor: pointer; font-size: 12px; outline: none; display: flex; align-items: center; justify-content: center; margin: 2px 0; padding: 6px 0; transition: 0.3s opacity; }
            .pl-btn-primary:hover { opacity: 0.9; }
            .pl-btn-success { background: #55af28; }
            .pl-btn-info { background: #606266; }
            .pl-btn-warning { background: #da9328; }
            .pl-btn-danger { background: #cc3235; }
            .xunlei-button.FileMenu__item--pl,.xunlei-button {display: inline-flex !important;align-items: center !important;justify-content: center !important;vertical-align: middle !important;min-height: 32px !important;line-height: 32px !important;padding: 0 14px !important;margin: 0 6px 0 0 !important;border-radius: 4px !important;border: none !important;background: #3f85ff !important;color: #fff !important;font-size: 14px !important;cursor: pointer !important;position: relative !important;flex-shrink: 0 !important;box-sizing: border-box !important;}
            .xunlei-button:hover {background: #619bff !important;}
            .xunlei-button i {margin-right: 4px;font-size: 16px;}
            .xunlei-button span {font-size: 14px;}
            .pl-dropdown-menu {position: absolute;left: 0;right: auto;top: 36px;padding: 5px 0;color: #25262b;background: #fff;z-index: 9999;min-width: 110px;border: 1px solid #ddd;border-radius: 8px;box-shadow: 0 8px 24px rgba(28,28,32,.12);display: none;}
            .pl-button:hover .pl-dropdown-menu {display: block !important;}
            .pl-dropdown-menu-item {height: 32px;display: flex;align-items: center;justify-content: center;cursor: pointer;color: #333;font-size: 13px;}
            .pl-dropdown-menu-item:hover {background-color: rgba(132,133,141,0.08);}
            .pl-button-init {opacity: 0.7;animation: easeInitOpacity 1.2s 3;animation-fill-mode: forwards;}
            @keyframes easeInitOpacity { from { opacity: 0.5; } 50% { opacity: 1 } to { opacity: 0.5; } }
            .pl-extra { margin-top: 10px; display: flex; }
            .pl-extra button { flex: 1; }
            .pl-setting-label { display: flex; align-items: center; justify-content: space-between; padding-top: 10px; }
            .pl-label { flex: 0 0 100px; text-align: left; }
            .pl-input { flex: 1; padding: 8px 10px; border: 1px solid #c2c2c2; border-radius: 5px; font-size: 14px; }
            .pl-color { flex: 1; display: flex; flex-wrap: wrap; margin-right: -10px; }
            .pl-color-box { width: 35px; height: 35px; margin: 10px 10px 0 0; box-sizing: border-box; border: 1px solid #fff; cursor: pointer; }
            .pl-color-box.checked { border: 3px dashed #111 !important; }
            .tag-danger { color: #cc3235; margin: 0 5px; }
            .pl-tooltip { position: absolute; color: #fff; max-width: 600px; font-size: 12px; padding: 5px 10px; background: #333; border-radius: 5px; z-index: 110000; line-height: 1.3; display: none; word-break: break-all; }
            @keyframes load { 0% { transform: rotate(0deg) } 100% { transform: rotate(360deg) } }
            .pl-loading-box > div > div { position: absolute; border-radius: 50%; }
            .pl-loading-box > div > div:nth-child(1) { top: 9px; left: 9px; width: 82px; height: 82px; background: #fff; }
            .pl-loading-box > div > div:nth-child(2) { top: 14px; left: 38px; width: 25px; height: 25px; background: #666; animation: load 1s linear infinite; transform-origin: 12px 36px; }
            .pl-loading { width: 16px; height: 16px; display: inline-block; overflow: hidden; background: none; }
            .pl-loading-box { width: 100%; height: 100%; position: relative; transform: translateZ(0) scale(0.16); backface-visibility: hidden; transform-origin: 0 0; }
            .pl-loading-box div { box-sizing: content-box; }
            .swal2-container { z-index: 100000 !important; }
            body.swal2-height-auto { height: inherit !important; }
            `;
            this.addStyle('panlinker-style', 'style', css);
        },
        async initDialog() {
            let result = await Swal.fire({
                title: pan.init[0],
                html: `<div><img style="width:250px;margin-bottom:10px;" src="${pan.img}" alt=""><input class="swal2-input" id="init" type="text" placeholder="${pan.init[1]}"></div>`,
                allowOutsideClick: false,
                showCloseButton: true,
                confirmButtonText: '确定'
            });
            if (result.isDismissed && result.dismiss === 'close') return;
            if (pan.num === $('#init').val() || pan.license === $('#init').val()) {
                base.setValue('setting_init_code', pan.num);
                base.setValue('license', pan.license);
                message.success(pan.init[2]);
                setTimeout(() => history.go(0), 1500);
            } else {
                await Swal.fire({
                    title: pan.init[3],
                    text: pan.init[4],
                    confirmButtonText: '重新输入',
                    imageUrl: pan.img,
                });
                await this.initDialog();
            }
        },
    };

    let xunlei = {
        convertLinkToAria(link, filename) {
            filename = base.fixFilename(filename);
            return encodeURIComponent(`aria2c "${link}" --out "${filename}"`);
        },
        convertLinkToBC(link, filename) {
            let bc = `AA/${encodeURIComponent(filename)}/?url=${encodeURIComponent(link)}ZZ`;
            return encodeURIComponent(`bc://http/${base.e(bc)}`);
        },
        convertLinkToCurl(link, filename) {
            let terminal = base.getValue('setting_terminal_type');
            filename = base.fixFilename(filename);
            return encodeURIComponent(`${terminal !== 'wp' ? 'curl' : 'curl.exe'} -L -C - "${link}" -o "${filename}"`);
        },

        addPageListener() {
            // SPA 路由变化时重试插入
            window.addEventListener('hashchange', async () => {
                await base.sleep(600);
                this.tryInsertButton();
                await base.sleep(900);
                this.tryInsertButton();
            });
            // 部分页面用 history 跳转
            const _push = history.pushState;
            history.pushState = function () {
                _push.apply(this, arguments);
                setTimeout(() => xunlei.tryInsertButton(), 500);
                setTimeout(() => xunlei.tryInsertButton(), 1500);
            };
            window.addEventListener('popstate', () => {
                setTimeout(() => xunlei.tryInsertButton(), 500);
            });

            doc.on('click', '.pl-button-mode', (e) => {
                mode = e.target.dataset.mode;
                Swal.showLoading();
                this.getPCSLink();
            });

            // API 下载 —— 不阻止默认行为，方便 IDM 右键接管
            doc.on('click', '.listener-link-api', function (e) {
                const filename = this.dataset.filename || '';
                if (filename) {
                    this.setAttribute('download', filename);
                }
            });

            // 复制单条直链
            doc.on('click', '.listener-copy-link', function (e) {
                e.preventDefault();
                e.stopPropagation();
                const link = this.dataset.link;
                base.setClipboard(link);
                const $btn = $(this);
                const old = $btn.text();
                $btn.text('已复制').css('opacity', 0.6);
                setTimeout(() => $btn.text(old).css('opacity', 1), 1500);
                message.success('链接已复制，可直接粘贴到 IDM');
            });

            // 复制全部 API 直链
            doc.on('click', '.listener-copy-all-api', function () {
                let allLinks = [];
                $('.listener-link-api').each(function () {
                    allLinks.push(this.href || this.dataset.link);
                });
                base.setClipboard(allLinks.join('\n'));
                message.success(`已复制 ${allLinks.length} 条直链`);
            });

            // 复制文件名（保留原功能）
            doc.on('click', '.listener-link-api-btn', (e) => {
                e.preventDefault();
                e.stopPropagation();
                base.setClipboard(e.target.dataset.filename);
                $(e.target).text('复制成功').animate({opacity: '0.5'}, 'slow');
                setTimeout(() => $(e.target).text('复制文件名').css('opacity', 1), 1500);
            });

            // Aria 复制
            doc.on('click', '.listener-link-aria, .listener-copy-all', (e) => {
                e.preventDefault();
                base.setClipboard(decodeURIComponent(e.target.dataset.link));
                $(e.target).text('复制成功，快去粘贴吧！').animate({opacity: '0.5'}, 'slow');
            });

            doc.on('click', '.listener-open-setting', () => base.showSetting());
        },

        /** 稳健插入按钮 —— 优先插到「添加」前面 */
        tryInsertButton() {
            if (document.querySelector('.pl-button') || document.querySelector('.pl-button-init')) {
                return true;
            }

            // 精确找顶部菜单容器
            const menuBar = document.querySelector('[class*="FileMenu__menus"]');
            if (!menuBar) {
                console.log('[迅雷下载助手] 未找到 FileMenu 菜单栏，稍后重试…');
                return false;
            }

            // 优先找「添加」按钮，插到它前面
            const items = Array.from(menuBar.querySelectorAll('a, button, [class*="FileMenu__item"], div, span'));
            let addBtn = items.find(el => {
                const t = (el.textContent || '').replace(/\s+/g, '');
                return t === '添加' || t.includes('添加');
            });

            // 找不到「添加」再找「下载」
            if (!addBtn) {
                addBtn = items.find(el => {
                    const t = (el.textContent || '').replace(/\s+/g, '');
                    return t === '下载' || t.includes('下载');
                });
            }

            // 再找不到就找「分享」或「传输列表」
            if (!addBtn) {
                addBtn = items.find(el => {
                    const t = (el.textContent || '').replace(/\s+/g, '');
                    return t.includes('分享') || t.includes('传输列表');
                });
            }

            const isInit = !(pan.num === base.getValue('setting_init_code') || pan.license === base.getValue('license'));
            let $button;

            if (isInit) {
                $button = $(`<div class="xunlei-button pl-button-init FileMenu__item--pl"><i class="xlpfont xlp-download"></i><span>下载助手</span></div>`);
                $button.on('click', () => base.initDialog());
            } else {
                $button = $(`<div class="xunlei-button pl-button FileMenu__item--pl"><i class="xlpfont xlp-download"></i><span>下载助手</span><ul class="pl-dropdown-menu"><li class="pl-dropdown-menu-item pl-button-mode" data-mode="api">API下载</li><li class="pl-dropdown-menu-item pl-button-mode" data-mode="aria">Aria下载</li><li class="pl-dropdown-menu-item listener-open-setting">助手设置</li>${pan.code == 200 && version < pan.version ? (pan.new || '') : ''}</ul></div>`);
            }

            if (addBtn) {
                $(addBtn).before($button);
            } else {
                // 找不到具体按钮就插到菜单栏最前面（搜索框之前）
                const search = menuBar.querySelector('[class*="FileMenu__searchWrapper"]');
                if (search) {
                    $(search).before($button);
                } else {
                    $(menuBar).prepend($button);
                }
            }

            console.log('%c[迅雷下载助手] 按钮已插入到「添加」按钮前面', 'color:green;font-weight:bold');
            return true;
        },

        getToken() {
            let credentials = {}, captcha = {};
            for (let i = 0; i < localStorage.length; i++) {
                let key = localStorage.key(i);
                if (/^credentials_/.test(key)) {
                    credentials = base.getStorage(key) || {};
                }
                if (/^captcha_[\w]{16}/.test(key)) {
                    captcha = base.getStorage(key) || {};
                }
            }
            let deviceRaw = base.getStorage('deviceid') || '';
            let deviceid = '';
            try {
                deviceid = /(\w{32})/.exec(String(deviceRaw).split(','))[0];
            } catch (e) {
                deviceid = '';
            }
            return {credentials, captcha, deviceid};
        },

        async getFileUrlByOnce(item, index, token) {
            try {
                if (item.downloadUrl) {
                    return {index, downloadUrl: item.downloadUrl};
                }
                let res = await base.get(pan.pcs[0] + item.id, {
                    'Authorization': `${token.credentials.token_type} ${token.credentials.access_token}`,
                    'content-type': 'application/json',
                    'x-captcha-token': token.captcha.token,
                    'x-device-id': token.deviceid,
                });
                if (res.web_content_link) {
                    return {index, downloadUrl: res.web_content_link};
                }
                return {index, downloadUrl: '获取下载地址失败，请刷新重试！'};
            } catch (e) {
                return {index, downloadUrl: '提示：请先登录网盘后刷新页面！'};
            }
        },

        async getPCSLink() {
            selectList = this.getSelectedList();
            if (selectList.length === 0) {
                return message.error('提示：请先勾选要下载的文件！');
            }
            if (this.isOnlyFolder()) {
                return message.error('提示：请打开文件夹后勾选文件！');
            }

            if (pt === 'home') {
                let token = this.getToken();
                if (!token.credentials || !token.credentials.access_token) {
                    return message.error('提示：请先登录网盘后刷新页面！');
                }
                let queue = selectList.map((item, index) => this.getFileUrlByOnce(item, index, token));
                const res = await Promise.all(queue);
                res.forEach(val => {
                    selectList[val.index].downloadUrl = val.downloadUrl;
                });
            } else {
                let dialog = await Swal.fire({
                    toast: true,
                    icon: 'info',
                    title: `提示：请将文件<span class="tag-danger">[保存到网盘]</span>👉前往<span class="tag-danger">[我的网盘]</span>中下载！`,
                    showConfirmButton: true,
                    confirmButtonText: '点击保存',
                    position: 'top',
                });
                if (dialog.isConfirmed) {
                    let btn = document.querySelector('.saveToCloud') || document.querySelector('[class*="save"]');
                    btn && btn.click();
                    return;
                }
            }

            let html = this.generateDom(selectList);
            this.showMainDialog(pan[mode][0], html, pan[mode][1]);
        },

        generateDom(list) {
            let content = '<div class="pl-main">';
            let alinkAllText = '';
            list.forEach((v, i) => {
                if (v.kind === 'drive#folder') return;
                let filename = v.name;
                let size = base.sizeFormat(+v.size);
                let dlink = v.downloadUrl;

                if (mode === 'api') {
                    content += `<div class="pl-item">
                        <div class="pl-item-name listener-tip" data-size="${size}">${filename}</div>
                        <a class="pl-item-link listener-link-api"
                           href="${dlink}"
                           data-filename="${filename}"
                           data-link="${dlink}"
                           data-index="${i}"
                           target="_blank"
                           rel="noopener noreferrer">${dlink}</a>
                        <span class="pl-item-btn listener-copy-link" data-link="${dlink}">复制链接</span>
                        <span class="pl-item-btn listener-link-api-btn" data-filename="${filename}">复制文件名</span>
                    </div>`;
                }

                if (mode === 'aria') {
                    let alink = this.convertLinkToAria(dlink, filename);
                    alinkAllText += alink + '\r\n';
                    content += `<div class="pl-item">
                        <div class="pl-item-name listener-tip" data-size="${size}">${filename}</div>
                        <a class="pl-item-link listener-link-aria" href="${alink}" title="点击复制aria2c链接" data-filename="${filename}" data-link="${alink}">${decodeURIComponent(alink)}</a>
                    </div>`;
                }
            });
            content += '</div>';

            if (mode === 'api') {
                content += `<div class="pl-extra"><button class="pl-btn-primary listener-copy-all-api">复制全部直链</button></div>`;
            }
            if (mode === 'aria') {
                content += `<div class="pl-extra"><button class="pl-btn-primary listener-copy-all" data-link="${alinkAllText}">复制全部链接</button></div>`;
            }
            return content;
        },

        async sendLinkToRPC(filename, link) {
            let rpc = {
                domain: base.getValue('setting_rpc_domain'),
                port: base.getValue('setting_rpc_port'),
                path: base.getValue('setting_rpc_path'),
                token: base.getValue('setting_rpc_token'),
                dir: base.getValue('setting_rpc_dir'),
            };
            let url = `${rpc.domain}:${rpc.port}${rpc.path}`;
            let rpcData = {
                id: new Date().getTime(),
                jsonrpc: '2.0',
                method: 'aria2.addUri',
                params: [`token:${rpc.token}`, [link], {
                    dir: rpc.dir,
                    out: filename,
                    header: []
                }]
            };
            try {
                let res = await base.post(url, rpcData, {}, '');
                if (res.result) return 'success';
                return 'fail';
            } catch (e) {
                return 'fail';
            }
        },

        getSelectedList() {
            try {
                let selectedList = [];
                // 兼容多种列表 class
                let doms = document.querySelectorAll(
                    '.SourceListItem__item--XxpOC, [class*="SourceListItem"], [class*="file-item"], [class*="list-item"]'
                );
                for (let dom of doms) {
                    let vue = dom.__vue__;
                    if (vue && vue.selected && vue.info && vue.selected.includes(vue.info.id)) {
                        selectedList.push(vue.info);
                    }
                }
                if (selectedList.length) return selectedList;

                // 备选：从页面根组件取选中
                let root = document.querySelector('#root') || document.querySelector('#app') || document.body;
                let walk = (el) => {
                    if (!el || selectedList.length) return;
                    if (el.__vue__ && el.__vue__.selectedList) {
                        selectedList = el.__vue__.selectedList;
                        return;
                    }
                    if (el.__vue__ && el.__vue__.selected && Array.isArray(el.__vue__.selected)) {
                        // 部分版本 selected 是 id 数组，需配合 fileList
                    }
                    for (let child of el.children || []) walk(child);
                };
                walk(root);
                return selectedList;
            } catch (e) {
                console.error(e);
                return [];
            }
        },

        detectPage() {
            let path = location.pathname;
            if (/^\/$/.test(path) || path === '') return 'home';
            if (/^\/(s|share)\//.test(path)) return 'share';
            // 迅雷网盘主界面多为 /
            if (/pan\.xunlei\.com/.test(location.host)) return 'home';
            return '';
        },

        isOnlyFolder() {
            for (let i = 0; i < selectList.length; i++) {
                if (selectList[i].kind === 'drive#file') return false;
            }
            return true;
        },

        showMainDialog(title, html, footer) {
            Swal.fire({
                title,
                html,
                footer,
                allowOutsideClick: false,
                showCloseButton: true,
                showConfirmButton: false,
                position: 'top',
                width,
                padding: '15px 20px 5px',
                customClass,
            });
        },

        async initPanLinker() {
            base.initDefaultConfig();
            base.addPanLinkerStyle();
            pt = this.detectPage();

            try {
                let res = await base.post(
                    `https://api.youxiaohou.com/config/v2/xunlei?ver=${version}&a=${author}`,
                    {}, {}, 'text'
                );
                pan = JSON.parse(base.d(res));
                // 把下面的 你的激活码 换成真实码
                base.setValue('setting_init_code', 'AGPL3');
                base.setValue('license', 'AGPL3');
            } catch (e) {
                console.error('[迅雷下载助手] 配置拉取失败', e);
                message.error('配置获取失败，请检查网络或稍后再试');
                // 最小兜底，避免后面报错
                pan = pan || {
                    init: ['请输入激活码', '激活码', '激活成功', '错误', '激活码不正确'],
                    img: '',
                    num: '',
                    license: '',
                    pcs: [''],
                    api: ['API下载', ''],
                    aria: ['Aria下载', ''],
                    rpc: ['RPC下载', ''],
                    curl: ['cURL下载', ''],
                    bc: ['BC下载', ''],
                    d: 'https://www.youxiaohou.com',
                    code: 0,
                    version: version,
                    footer: ''
                };
            }
            Object.freeze && Object.freeze(pan);

            // 立即 + 多次重试插入（应对 SPA）
            this.tryInsertButton();
            setTimeout(() => this.tryInsertButton(), 800);
            setTimeout(() => this.tryInsertButton(), 2000);
            setTimeout(() => this.tryInsertButton(), 4000);
            setInterval(() => this.tryInsertButton(), 5000);

            this.addPageListener();
            base.createTip();
            base.createDownloadIframe();
            base.registerMenuCommand();
        }
    };

    if (/pan\.xunlei\.com/.test(location.host)) {
        xunlei.initPanLinker();
    }
})();
