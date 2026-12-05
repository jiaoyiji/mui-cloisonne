// document.addEventListener('plusready', function() {
// 	//console.log("所有plus api都应该在此事件发生后调用，否则会出现plus is undefined。")

// });
// 获得焦点变色
$(function() {
	const $footers = $('.footers')
	const $textarea = $('.footers textarea')
	const $Ftbtn = $('.footers button')
	const $Fticon = $('.footers button .mui-icon-paperplane')
	const $mainBody = $('.mainBody:eq(0)')
	const $contentBody = $('#contentBody')
	$textarea.on('focus', function() {
		$footers.addClass('addFooterBorders')
		$Ftbtn.css('backgroundColor', 'orange')
		$Ftbtn.prop('disabled', false)
	})
	$textarea.on('blur', function() {
		$footers.removeClass('addFooterBorders')
		$Ftbtn.css('backgroundColor', '')
		$Ftbtn.prop('disabled', true)
	})

	$Ftbtn.on('tap',function(){
		const content = $textarea.val()
		let list = `<div class="fatherMine" style="display: flex;justify-content: flex-end;">
					<div class="mineTalk" style="margin: 0;">
						${content}
					</div>
				</div>`
		$contentBody.append(list)
		$textarea.val('')
		$changeNumber.text(0+'/1000')
		let tt = `以下是关于为什么我们要学习非物质文化遗产（非遗）的总结:1.传承历史文化：保护祖先的生活方式和技艺，不让宝贵的文化遗产失传。
					2.增强文化认同：加深对自身文化的理解，提升归属感和自豪感。
					3.促进文化交流：搭建不同文化之间的桥梁，增进理解和尊重。
					4.推动经济发展：通过文化旅游和手工艺品市场，为地方经济带来新活力。
					5.激发创新灵感：从传统技艺中汲取创意，应用于现代设计和艺术创作。
					6.维护文化多样性：在全球化背景下，确保不同文化形态得以延续和发展。
					7.教育与研究价值：提供丰富的教育资源和学术研究素材。
					8.环境保护：学习古人与自然和谐共处的智慧，应对现代环境问题。
					9.社会和谐：通过传统活动增强社区凝聚力，促进心理健康。
					10.履行国际责任：共同保护人类共同的文化遗产，响应全球保护倡议。
学习非遗不仅是为了回顾过去，更是为了更好地面向未来，保留文化的根脉并促进社会的和谐与进步。`
		let ee = `掐丝珐琅（景泰蓝）的制作步骤可以简洁概括为以下几步：

1. 设计：绘制图案并转印到金属胎体上。
2. 制胎：用铜等金属制成所需的器型。
3. 掐丝：将细铜丝按照图案粘贴在金属胎体上，形成图案轮廓。
4. 点蓝：用特制工具将不同颜色的珐琅釉料填充到铜丝围成的区域。
5. 烧蓝：将填好釉料的作品放入高温炉中反复烧制，使釉料熔化并附着。
6. 打磨：对烧制后的作品进行粗磨和细磨，确保表面光滑。
7.镀金（可选）：对铜丝部分进行镀金处理，增加光泽和耐久性。
8. 检验：检查成品质量，确保无瑕疵后包装。

每一步都需要精细的操作和经验，最终形成精美的艺术品。`
		let oo = `xxxx年xx月xx日 星期x 晴
今天，我有幸体验了掐丝珐琅的制作过程，感受了一把传统工艺的魅力。一进入工作室，就被满室的精美作品所吸引，每一件都散发着独特的光彩。

首先，老师为我们介绍了掐丝珐琅的历史和基本步骤。然后，我们开始动手制作。我选择了一个简单的花瓶图案，先在铜胎上仔细描绘，再用镊子将细铜丝一点点弯折、粘贴，形成图案的轮廓。这个过程需要极大的耐心，稍有不慎就会影响整体效果。

接下来是点蓝，我用小勺小心翼翼地将彩色釉料填入铜丝围成的空隙中。看着色彩逐渐丰富起来，心中充满了成就感。最后，经过高温烧制和打磨，我的小花瓶终于完成了。虽然不算完美，但它承载了我的心血和对这门古老艺术的敬意。

这次体验让我深刻体会到，每一项传统技艺背后，都是无数工匠的智慧和坚持。希望未来能有更多人了解并传承这些宝贵的文化遗产。

`		
		if(content == '你好'){
			textBox('You:'+content,'您好，请问有什么问题呢',1,500)

		}else if(/[学|习]/.test(content) === true){
			textBox('You:'+content,tt,2,2000)

		}else if(/[步|骤]/.test(content) === true){
			textBox('You:'+content,ee,3,100)

		}else if(/[日|记]/.test(content) === true){
			textBox('You:'+content,oo,4,3500)

		}else{
			textBox('You:'+content,'功能将会继续完善感谢您的支持')
		}
	
		
	})
	
	
	const $changeNumber = $('.footers .changeNumber')
	$textarea.on('input', function() {
		let text = $(this).val()
		let lengths = text.length
		$changeNumber.text(lengths + '/1000')
	})

	//随机速度板块
	function random(max, min) {
		return Math.floor(Math.random() * (max - min + 1) + min)
	}


	function textBox(title, main,number,timer) {
		// console.log(number);
		const textBox = `<div class="mainBody" style="margin: 20px 0;">
						<p>${title}</p>
						<div style="display: flex;align-items: center;font-size: 12px;" class="orangeStudy">
							<div style="width: 10px;height: 10px;border-radius: 50%;background-color: #f8a569;" id="aniRadio"></div>
							<div style="margin-left: 8px;margin-bottom: 2px;">拾遗大脑思考中...</div>
						</div>
						<span style="word-break: break-word;font-size: 12px;">${main}</span>
						<p style="font-size: 12px;color:#f98949b5;" class="answer">正在回答中...</p>
					</div>`
		$contentBody.append(textBox)
		const $spans = $(`#contentBody .mainBody:eq(${number}) span`)
		console.log($spans);
		const texts = $spans.html()
		$spans.html('')
		// console.log(lengths);
		setTimeout(function(){
			typeWriter(0);
		},timer)
		

		function typeWriter(index) {
			let numes = random(5, 50)
			if (index < texts.length) {
				$spans.html($spans.html() + texts.charAt(index));
				setTimeout(function() {
					typeWriter(index + 1);
				}, numes);
			}else{
				$('#contentBody .mainBody .orangeStudy').hide()
				$('#contentBody .mainBody .answer').text('ShiYi thought out')
			}
		}

	}

	function backBox(text) {
		const textBox = `<div class="fatherMine" style="width: 100%;display: flex;justify-content: flex-end;">
					<div class="mineTalk" style="width: 90%;margin: 0;">
						${text}
					</div>
				</div>`
	}


	//业务选择点击地方！！
	const $ywTap = $('.sizeBox .ulStyle_sizeBox')
	$ywTap.on('tap', function() {
		const datasNum = $(this).data('mine')
		const datasChange = $('.sizeBox .ulStyle_sizeBox').eq(datasNum)
		if (datasNum == 0) {
			$mainBody.fadeOut(500, function() {
				$contentBody.fadeIn(500, function() {
					const first = datasChange.find('p').first().text()
					// 自我介绍固定程序
					const mineName =
						'我是拾遗匠心，专注于打造智能学习的人工智能。我的出现旨在为人们的生活带来更多的便利与乐趣。无论是应用上的疑难解答，还是日常生活的计算，我都能提供帮助和支持。作为新生的人工智能，我对这个世界充满了好奇与探索的欲望。希望在未来的时间里，能够与各位共同成长，一起探索科技带来的无限可能。期待与每一位朋友建立深厚的友谊，让我们携手共创美好未来！'
					textBox(first, mineName, datasNum,800)
				})
			})
		}
	})
	// var $output = $("#typewriter");
	// var speed = 150;

	// function typeWriter(index) {
	// 	if (index < text.length) {
	// 		$output.append(text.charAt(index));
	// 		setTimeout(function() {
	// 			typeWriter(index + 1);
	// 		}, speed);
	// 	}
	// }
	// typeWriter(0);



})
