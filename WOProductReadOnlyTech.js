var WOProductReadOnlyTech = (function () {

    function onLoad(executionContext) {
        var formContext = executionContext.getFormContext();

        var fields = [
            "msdyn_unit",
            "msdyn_warehouse",
            "msdyn_workorder",
            "msdyn_customerasset",
            "ctk_warehousename",
	    "msdyn_linestatus",
            "msdyn_workorder",
            "msdyn_name"
        ];

        fields.forEach(function (fieldName) {
            var control = formContext.getControl(fieldName);
            if (control) {
                control.setDisabled(true);
            }
        });
    }

    return {
        onLoad: onLoad
    };
})();