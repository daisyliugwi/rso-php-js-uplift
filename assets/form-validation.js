$(function() {
	$("#envsearch").validate();


  $.validator.addClassRules("valid", {
        require_from_group: [1, ".valid"]
    });

});
