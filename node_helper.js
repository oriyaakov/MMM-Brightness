var NodeHelper = require("node_helper");
var exec = require("child_process").exec;

module.exports = NodeHelper.create({
	start: function () {
		console.log("Starting node_helper for: MMM-Brightness");
		this.config = null;
		this.currentState = null;
		this.displayOutput = null;
	},

	socketNotificationReceived: function (notification, config) {
		if (notification === "BRIGHTNESS_START") {
			this.config = config;
			this.detectDisplay();
		}
	},

	detectDisplay: function () {
		var self = this;
		exec("DISPLAY=:0 xrandr --query | grep ' connected' | head -1 | awk '{print $1}'", function (err, stdout) {
			if (err || !stdout.trim()) {
				console.error("MMM-Brightness: Could not detect display output, defaulting to HDMI-1");
				self.displayOutput = "HDMI-1";
			} else {
				self.displayOutput = stdout.trim();
				console.log("MMM-Brightness: Detected display: " + self.displayOutput);
			}
			self.applyBrightness();
			setInterval(function () {
				self.applyBrightness();
			}, self.config.checkInterval);
		});
	},

	applyBrightness: function () {
		var hour = new Date().getHours();
		var isDimTime = hour >= this.config.dimStartHour && hour < this.config.dimEndHour;
		var targetState = isDimTime ? "dim" : "full";

		if (targetState === this.currentState) {
			return;
		}

		var brightness = isDimTime ? this.config.dimBrightness : this.config.fullBrightness;
		var self = this;
		var cmd = "DISPLAY=:0 xrandr --output " + this.displayOutput + " --brightness " + brightness;

		exec(cmd, function (err) {
			if (err) {
				console.error("MMM-Brightness: xrandr error:", err.message);
				return;
			}
			self.currentState = targetState;
			console.log("MMM-Brightness: Set brightness to " + brightness + " (" + targetState + ")");
		});
	}
});
