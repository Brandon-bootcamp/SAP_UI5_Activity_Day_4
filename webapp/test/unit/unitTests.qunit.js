/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"com/training/exer1delacruz/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});
