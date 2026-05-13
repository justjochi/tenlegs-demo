(function() {
	function mergeModules(prefix, sourceModules) {
		$.each(sourceModules, function(moduleTag, moduleData) {
			demo_content[prefix + moduleTag] = moduleData;
		});
	}

	mergeModules("v2-", demo_content_v2);
	mergeModules("bluespace-", demo_content_bluespace);
})();
