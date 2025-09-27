// كود بسيط لمحاكاة WowSlider (سلايدر صور)
$(document).ready(function(){
	let images = [
		'../images/offee17.jpg',
		'../images/coffee11.jpg',
		'../images/coffee18.jpg',
		'../images/coffee13.jpg'
	];
	let i = 0;
	function showSlider(){
		$('#wowslider-img').attr('src', images[i]);
	}
	$('#wowslider-next').click(function(){
		i = (i+1)%images.length;
		showSlider();
	});
	$('#wowslider-prev').click(function(){
		i = (i-1+images.length)%images.length;
		showSlider();
	});
	showSlider();
});
