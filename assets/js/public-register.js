$(function() {

	$("#search").validate({

	rules: {
		reference: {
      minlength: 2,
			maxlength: 50
    },
		permit: {
      minlength: 2,
			maxlength: 50
    },
		holder: {
      minlength: 2,
			maxlength: 50
    },
		location: {
			minlength: 2,
			maxlength: 50
		},
		postcode: {
			minlength: 4,
			maxlength: 4
		}
  },
	messages: {
		reference: {
			minlength: jQuery.validator.format('<em class="alert">Please enter at least {0} characters required.</em>'),
			maxlength: jQuery.validator.format('<em class="alert">Too many characters have been entered</em>')
		},
		permit: {
			minlength: jQuery.validator.format('<em class="alert">Please enter at least {0} characters required.</em>'),
			maxlength: jQuery.validator.format('<em class="alert">Too many characters have been entered</em>')
		},
		holder: {
			minlength: jQuery.validator.format('<em class="alert">Please enter at least {0} characters required.</em>'),
			maxlength: jQuery.validator.format('<em class="alert">Too many characters have been entered</em>')
		},
		date_to: {
			greaterThan: jQuery.validator.format('<em class="alert">The date entered is earlier than the from date.</em>')
		},

		location: {
			minlength: jQuery.validator.format('<em class="alert">Please enter at least {0} characters required.</em>'),
			maxlength: jQuery.validator.format('<em class="alert">Too many characters have been entered</em>')
		},
		postcode: {
			minlength: jQuery.validator.format('<em class="alert">Please enter a valid postcode.</em>'),
			maxlength: jQuery.validator.format('<em class="alert">Please enter a valid postcode.</em>')
		}
  }
});

  $.validator.addClassRules("valid", {
        require_from_group: [1, ".valid"]
    });

		jQuery.validator.addMethod("greaterThan", function(value, element, params) {
		    if (this.optional(element)) {  // "required" not in force and field is empty
		        return true;
		    } else {  // otherwise, use your rule
		        if (!/Invalid|NaN/.test(new Date(value))) {
		            return new Date(value) > new Date($(params).val());
		        }
		        return isNaN(value) && isNaN($(params).val()) || (Number(value) > Number($(params).val()));
		    }
		},'Must be greater than {0}.');

		$.validator.addMethod( "require_from_group", function( value, element, options ) {
			var $fields = $( options[ 1 ], element.form ),
				$fieldsFirst = $fields.eq( 0 ),
				validator = $fieldsFirst.data( "valid_req_grp" ) ? $fieldsFirst.data( "valid_req_grp" ) : $.extend( {}, this ),
				isValid = $fields.filter( function() {
					return validator.elementValue( this );
				} ).length >= options[ 0 ];

			// Store the cloned validator for future validation
			$fieldsFirst.data( "valid_req_grp", validator );

			// If element isn't being validated, run each require_from_group field's validation rules
			if ( !$( element ).data( "being_validated" ) ) {
				$fields.data( "being_validated", true );
				$fields.each( function() {
					validator.element( this );
				} );
				$fields.data( "being_validated", false );
			}
			return isValid;
		}, $.validator.format( '<em class="alert">Please fill at least 1 or more of these fields.</em>' ) );

});

function goBack() {
	window.history.back();
};
