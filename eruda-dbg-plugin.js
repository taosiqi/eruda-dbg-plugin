// Eruda dbg 插件
(function () {
    // open web debugger console
    if (typeof eruda !== 'undefined') {
        eruda.init();
        // 添加自定义插件
        eruda.add({
            name: 'dbg',
            init($el) {
                const html = `
          <div style="padding: 10px;">
            <div style="margin-bottom: 10px;">
              <label style="display: block; margin-bottom: 5px; font-size: 14px;">Rate 值:</label>
              <input type="number" id="rateInput" placeholder="请输入 rate 值" 
                style="padding: 8px; width: calc(100% - 20px); border: 1px solid #ddd; border-radius: 4px; font-size: 14px;">
            </div>
            <button id="rateBtn" 
              style="padding: 8px 16px; width: 100%; background-color: #4CAF50; color: white; border: none; border-radius: 4px; font-size: 14px; cursor: pointer;">
              执行 dbg.rate
            </button>
            <div id="rateResult" style="margin-top: 10px; font-size: 12px; color: #666;"></div>
          </div>
        `;
                $el.html(html);

                // 绑定点击事件
                const rateBtn = $el.find('#rateBtn')[0];
                const rateInput = $el.find('#rateInput')[0];
                const rateResult = $el.find('#rateResult')[0];

                rateBtn.addEventListener('click', () => {
                    const rateValue = rateInput.value;
                    if (rateValue === '') {
                        rateResult.textContent = '请输入 rate 值';
                        rateResult.style.color = '#f44336';
                        return;
                    }

                    const rate = parseFloat(rateValue);
                    if (isNaN(rate)) {
                        rateResult.textContent = '请输入有效的数字';
                        rateResult.style.color = '#f44336';
                        return;
                    }

                    try {
                        if (window.dbg && window.dbg.rate) {
                            window.dbg.rate(rate);
                            rateResult.textContent = '已执行 dbg.rate(' + rate + ')';
                            rateResult.style.color = '#4CAF50';
                        } else {
                            rateResult.textContent = 'dbg 对象未初始化，请等待游戏加载完成';
                            rateResult.style.color = '#f44336';
                        }
                    } catch (error) {
                        rateResult.textContent = '执行失败: ' + (error.message || error);
                        rateResult.style.color = '#f44336';
                    }
                });

                // 支持回车键执行
                rateInput.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') {
                        rateBtn.click();
                    }
                });

                this._$el = $el;
            },
            show() {
                this._$el.show();
            },
            hide() {
                this._$el.hide();
            },
            destroy() { }
        });
    }
})();
