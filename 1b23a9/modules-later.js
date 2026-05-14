(function() {
	function mergeModules(prefix, sourceModules) {
		$.each(sourceModules, function(moduleTag, moduleData) {
			demo_content[prefix + moduleTag] = moduleData;
		});
	}

	function addCustomModule(moduleTag, title, pages) {
		demo_content[moduleTag] = {
			"title": title,
			"pages": pages
		};
	}

	mergeModules("v2-", demo_content_v2);
	mergeModules("bluespace-", demo_content_bluespace);

	addCustomModule("showcase-experience-learning", "Experience Learning", {
		"section-1": "Experience Learning",
		"student-ela-form": "Student ELA Form",
		"admin-ela-listing": "Admin ELA Listing",
		"admin-ela-flags-and-notes": "Admin ELA Flags &amp; Notes",
		"admin-ela-detail": "Admin ELA Detail",
		"employer-ela-evaluation-form": "Employer Experience Evaluation",
		"section-2": "Approvals Workflow",
		"create-internship-agreement": "Starting An Application",
		"approval-requests-1": "Approval Stage 1",
		"internship-agreement-email": "Approval Email Notification",
		"approval-requests-2": "Approval Stage 2"
	});

	addCustomModule("showcase-parent-portal", "Parent Portal", {
		"section-1": "Community",
		"parent-directory": "Parent Directory",
		"parent-profile": "Parent Profile",
		"parent-bulletin-listing": "Bulletin Listing",
		"parent-bulletin-detail": "Bulletin Detail",
		"parent-bulletin-form": "Post a Bulletin",
		"section-2": "News &amp; Events",
		"parent-news": "News Feed",
		"parent-newsletter": "Newsletter",
		"network-events-listing": "Event Listing",
		"network-events-detail": "Event Detail",
		"communications-bulk-messaging": "Mass Communication",
		"email-digest": "Event Notifications",
		"section-3": "Student Connect",
		"parent-student-connect-no-connections": "Parent Connects to Student",
		"parent-student-connect-request": "Parent Requests Connection",
		"student-connect-request-received": "Student Receives Request",
		"parent-student-connect-1-connection": "Parent Accesses Student Info"
	});

	addCustomModule("showcase-alumni-relations", "Alumni Relations", {
		"section-1": "Community",
		"alumni-onboarding": "Alumni Onboarding",
		"alumni-community-network-home": "Network Home",
		"alumni-directory": "Directory",
		"email-digest": "Email Notifications",
		"section-2": "Profile &amp; Portfolio",
		"alumni-profile": "Member Profile",
		"alumni-portfolio": "Member Portfolio",
		"student-media-hub": "Media Hub",
		"section-3": "Resources",
		"alumni-resource-listing": "Resources Listing",
		"roadmap-resource-admin-listing": "Admin Resource Listing",
		"roadmap-resource-create-section": "Admin Create Resource Section",
		"roadmap-resource-create": "Admin Create Resource",
		"section-4": "Events",
		"alumni-events-listing": "Community Event Listing",
		"network-events-create": "Admin Creates an Event",
		"alumni-events-detail": "Community Event Detail",
		"network-events-admin-listing": "Admin Event Listing",
		"network-events-admin-detail": "Admin Event Detail",
		"network-events-checkin": "Event Check-In",
		"section-5": "Classifieds",
		"community-classifieds-listing": "Classified Listing",
		"community-classifieds-detail": "Classified Detail",
		"community-classifieds-form": "Post a Classified",
		"section-6": "Career Services",
		"careers-job-listing": "Job Board",
		"careers-job-detail": "Job Detail"
	});

	addCustomModule("showcase-interviews", "Interviews", {
		"section-1": "Scheduling &amp; Setup",
		"admin-room-setup": "Admin Room Setup",
		"employer-apply-to-interview": "Employer Apply to Interview",
		"admin-assign-rooms": "Admin Assign Rooms",
		"employer-setup-interview-slots": "Employer Setup Interview Slots",
		"section-2": "Booking &amp; Follow-Through",
		"student-apply-for-interviews": "Student Apply for Interviews",
		"employer-review-applicants": "Employer Review Applicants",
		"student-book-interview": "Student Books Interview",
		"student-booked-interviews": "Student Booked Interviews",
		"employer-interviews": "Employer Upcoming Interviews"
	});

	addCustomModule("showcase-admin-management", "Administrative Management", {
		"section-1": "Dashboard &amp; Audience",
		"admin-dashboard": "Admin Dashboard",
		"admin-audience": "Admin Audience",
		"admin-profile": "Admin Member Profile",
		"section-2": "Custom Reports",
		"admin-custom-reports": "Admin Custom Reports",
		"admin-custom-reports-menu": "Admin Custom Reports Menu",
		"admin-custom-reports-companies": "Admin Custom Company Reports",
		"section-3": "Reporting",
		"reporting-usage": "Usage Reports",
		"reporting-jobs": "Job Reports",
		"reporting-appointments": "Appointment Reports",
		"section-4": "Communications",
		"communications-admin-announcements": "Administrative Announcements",
		"communications-admin-user-listing": "User Management",
		"communications-bulk-messaging": "Mass Messaging",
		"section-5": "Student Insights",
		"admin-user-profile": "Administrative Info",
		"admin-user-connections": "Connections",
		"admin-user-activity": "Activity",
		"record-advising-outcome": "Advising Notes",
		"section-6": "Survey Outcomes",
		"admin-survey-listing": "Admin Survey Listing",
		"student-surveys": "Student Surveys",
		"student-first-destination-survey": "First Destination Survey"
	});
})();
