(function() {
	var genericSettings = {
		"root_name": "university",
		"long_name": "University",
		"short_name": "U",
		"logo_image": "university.png",
		"brand_color": "#66001b",
		"occupation": "Major: Computer Science",
		"location": "New York, NY",
		"is_school": 0,
		"user_name": "Miranda Kelley",
		"user_image": "miranda-robin-mitchell.jpg",
		"school_url": "university.edu",
		"brand_name": "Tenlegs",
		"brand_logo": "tenlegs-logo-600.png",
		"brand_gs_logo": "tenlegs-logo-gs.png"
	};

	function cloneSettings(overrides) {
		return $.extend({}, genericSettings, overrides || {});
	}

	function prefixModules(modules, prefix, titleOverrides) {
		var prefixed = {};

		$.each(modules, function(moduleTag, moduleTitle) {
			var prefixedTag = moduleTag.match(/^section/) ? moduleTag : prefix + moduleTag;
			prefixed[prefixedTag] = titleOverrides && titleOverrides[prefixedTag] ? titleOverrides[prefixedTag] : moduleTitle;
		});

		return prefixed;
	}

	function addPlatformDemo(tag, titleOverrides) {
		var sourceDemo = launcher_v2[tag];

		if (!sourceDemo) {
			return;
		}

		launcher[tag] = $.extend({}, cloneSettings(), {
			"demo_title": sourceDemo.demo_title,
			"modules": prefixModules(sourceDemo.modules, "v2-", titleOverrides)
		});
	}

	function addBluespaceDemo(tag) {
		var sourceDemo = launcher_bluespace[tag];

		if (!sourceDemo) {
			return;
		}

		launcher[tag] = $.extend({}, cloneSettings({
			"brand_name": "Bluespace",
			"brand_logo": "bluespace-logo.png",
			"brand_gs_logo": "bluespace-logo-gs.png"
		}), {
			"demo_title": sourceDemo.demo_title,
			"modules": prefixModules(sourceDemo.modules, "bluespace-")
		});
	}

	addPlatformDemo("74a95a");
	addPlatformDemo("7a76e7");
	addPlatformDemo("ca5de3");
	addPlatformDemo("093pa5", {
		"v2-experience-learning": "Experience Learning"
	});

	launcher["portfolio-showcase"] = $.extend({}, cloneSettings(), {
		"demo_title": "Portfolio Showcase",
		"modules": {
			"section-1": "Community &amp; Engagement",
			"overview": "Overview",
			"student-community": "Student Community",
			"showcase-parent-portal": "Parent Portal",
			"showcase-alumni-relations": "Alumni Relations",
			"mentoring": "Mentoring",
			"discussion-forums": "Discussion Forums",
			"bulletin-board": "Bulletin Board",
			"v2-groups": "Groups",
			"v2-project-engagement": "Collaboration",

			"section-2": "Career Services",
			"employer-management": "Employer Management",
			"job-board": "Job Board",
			"career-counseling": "Career Advising",
			"showcase-experience-learning": "Experience Learning",
			"v2-network-events-management": "Events Management",
			"showcase-interviews": "Interviews",
			"career-services-resources": "Career Resources",

			"section-3": "Administration",
			"showcase-admin-management": "Administrative Management"
		}
	});

	addBluespaceDemo("b1056ace");
	addBluespaceDemo("b1056ac2");
})();
