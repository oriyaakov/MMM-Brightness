Module.register("MMM-Brightness", {
	defaults: {
		dimBrightness: 0.75,
		fullBrightness: 1.0,
		dimStartHour: 0,
		dimEndHour: 6,
		checkInterval: 60 * 1000
	},

	start: function () {
		Log.info("Starting module: " + this.name);
		this.sendSocketNotification("BRIGHTNESS_START", this.config);
	}
});
