(function($,Menu){
	Menu.facebook = {};
	
	
	var requester = function(){
		var html = '<input type="button" class="split" value="split" />'+
		'<div class="item-list"><ul></ul></div>';
		var set = {
			html : html,
			btnTitle:'req',
			bind:function(){
				requester.findApp.apply(this);
			}
		};
		return Menu.wing(set);
	};
	requester.findApp = function()
	{
		console.clear();
		console.log(this);
		var list = $('#pagelet_requests ul.uiList:first li.pvm');
		list.each(function(){
			var $this = $(this);
			var li = $('<li></li>');
		});		
	}
	
	Menu.facebook.requester = requester;
	
})(jQuery,jQuery.fn.menu)
