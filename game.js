const stages = {
    networking: {
        name: "Networking",
        description:
            "Diagnose connectivity, addressing, Wi-Fi, DNS, and common network problems.",

        questions: [
            {
                question:
                    "One wired computer cannot access the internet, but every other computer in the room can. What should you check first?",

                choices: [
                    "The Ethernet cable and network connection",
                    "The building's internet provider",
                    "The user's monitor",
                    "The printer server"
                ],

                answer: 0,

                type:
                    "Hardware / Physical Layer Check",

                why:
                    "Because other computers are online, the overall network is probably functioning. The problem is more likely local to this computer.",

                how:
                    "Confirm the Ethernet cable is firmly connected to the PC and wall jack or switch. Look for link or activity lights on the Ethernet port.",

                next:
                    "If the connection looks correct, try a known-good Ethernet cable and then check the network adapter status in the operating system."
            },

            {
                question:
                    "The Ethernet cable is connected, but there are no link lights on the network port. What is the best next step?",

                choices: [
                    "Replace or test the Ethernet cable",
                    "Clear the browser history",
                    "Restart the printer spooler",
                    "Change the desktop wallpaper"
                ],

                answer: 0,

                type: "Hardware Check",

                why:
                    "No link light can indicate that the computer is not establishing a physical connection with the network.",

                how:
                    "Disconnect the existing cable and test with a known-good Ethernet cable. If possible, also test another wall jack or switch port.",

                next:
                    "If another cable and port do not work, inspect the network adapter or check whether it has been disabled."
            },

            {
                question:
                    "A Windows computer has an IP address beginning with 169.254. What does this usually mean?",

                choices: [
                    "The computer could not obtain an address from DHCP",
                    "The computer has a public internet address",
                    "The computer has successfully connected to DNS",
                    "The computer is connected through Bluetooth"
                ],

                answer: 0,

                type:
                    "Software / IP Configuration Check",

                why:
                    "Windows may assign an APIPA address beginning with 169.254 when it cannot obtain an IP address from a DHCP server.",

                how:
                    "Open Command Prompt and run ipconfig. Review the IPv4 address, subnet mask, gateway, and DHCP information.",

                next:
                    "Verify physical connectivity, then attempt to renew the DHCP lease or investigate the DHCP server or network."
            },

            {
                question:
                    "Which Windows command is commonly used to display the computer's current IP configuration?",

                choices: [
                    "ipconfig",
                    "mkdir",
                    "format",
                    "taskkill"
                ],

                answer: 0,

                type:
                    "Software / Command-Line Check",

                why:
                    "The ipconfig command displays network adapter information including IPv4 addresses and default gateways.",

                how:
                    "Open Command Prompt and type ipconfig. Use ipconfig /all for more detailed adapter information.",

                next:
                    "Compare the displayed settings with the expected network configuration."
            },

            {
                question:
                    "A computer can ping its default gateway but cannot open websites by name. What service should you investigate?",

                choices: [
                    "DNS",
                    "Bluetooth",
                    "Print Spooler",
                    "Display Manager"
                ],

                answer: 0,

                type:
                    "Software / Name Resolution Check",

                why:
                    "If network connectivity works but domain names do not resolve, DNS is a likely problem.",

                how:
                    "Test connectivity to an IP address and then test a hostname. Commands such as nslookup can help verify DNS resolution.",

                next:
                    "Check the configured DNS servers and determine whether they are reachable and responding."
            },

            {
                question:
                    "A laptop works on Ethernet but cannot connect through Wi-Fi. What should be checked first?",

                choices: [
                    "Whether Wi-Fi is enabled and the correct wireless network is selected",
                    "The monitor resolution",
                    "The printer queue",
                    "The CPU temperature"
                ],

                answer: 0,

                type:
                    "Wireless Configuration Check",

                why:
                    "Because Ethernet works, general internet access is available. The problem is likely isolated to the wireless adapter or configuration.",

                how:
                    "Check that airplane mode is off, Wi-Fi is enabled, and the user is attempting to connect to the correct SSID.",

                next:
                    "If Wi-Fi is enabled, forget and reconnect to the wireless network or inspect the wireless adapter."
            },

            {
                question:
                    "What does ping primarily help a technician test?",

                choices: [
                    "Whether another network host can be reached",
                    "Whether a monitor has power",
                    "Whether a keyboard works",
                    "Whether a printer has paper"
                ],

                answer: 0,

                type:
                    "Network Connectivity Test",

                why:
                    "Ping sends ICMP echo requests to help determine whether another device can be reached across the network.",

                how:
                    "Open a command line and type ping followed by an IP address or hostname.",

                next:
                    "Use the result to narrow the problem toward local configuration, routing, DNS, or the remote destination."
            },

            {
                question:
                    "Several computers in the same office suddenly lose network access at the same time. What does this suggest?",

                choices: [
                    "A shared network or infrastructure problem",
                    "Every keyboard failed simultaneously",
                    "Each user's browser cache failed",
                    "All monitors need replacement"
                ],

                answer: 0,

                type:
                    "Scope Identification",

                why:
                    "When several devices fail at once, the issue is more likely to involve shared infrastructure than one individual computer.",

                how:
                    "Determine which users, rooms, switches, or network segments are affected.",

                next:
                    "Inspect shared devices such as switches, access points, routers, or upstream services."
            },

            {
                question:
                    "A user reports very weak Wi-Fi only when working far from the access point. What is the likely issue?",

                choices: [
                    "Wireless signal strength or interference",
                    "A failed keyboard",
                    "A corrupt printer driver",
                    "Low monitor brightness"
                ],

                answer: 0,

                type:
                    "Wireless Signal Check",

                why:
                    "Wireless signals weaken with distance and can be affected by walls, interference, and physical obstacles.",

                how:
                    "Compare signal strength closer to the access point and check whether other devices experience the same issue.",

                next:
                    "Consider repositioning the user or access point, adjusting coverage, or investigating interference."
            },

            {
                question:
                    "After replacing the Ethernet cable, checking the adapter, and confirming correct IP settings, the computer still cannot reach the gateway. What should be investigated next?",

                choices: [
                    "The switch port or network infrastructure",
                    "The user's wallpaper",
                    "The mouse sensitivity",
                    "The speaker volume"
                ],

                answer: 0,

                type:
                    "Infrastructure Escalation",

                why:
                    "The local computer and cable have already been checked, so the next logical troubleshooting area is upstream network infrastructure.",

                how:
                    "Test another switch port or wall jack and determine whether the port is active and correctly configured.",

                next:
                    "If the local switch connection is confirmed, continue troubleshooting routing or escalate to the network administrator."
            }
        ]
    },

    hardware: {
        name:
            "Computer Hardware",

        description:
            "Troubleshoot power, storage, memory, overheating, displays, and physical components.",

        questions: [
            {
                question:
                    "A desktop computer does absolutely nothing when the power button is pressed. What should you verify first?",

                choices: [
                    "Power cable, outlet, and power supply switch",
                    "Browser history",
                    "Printer toner",
                    "Wi-Fi password"
                ],

                answer: 0,

                type:
                    "Physical Power Check",

                why:
                    "Before opening the computer or replacing components, verify that electrical power is actually reaching the system.",

                how:
                    "Check the power cable, wall outlet, surge protector, and the switch on the back of the power supply.",

                next:
                    "If external power is confirmed, investigate the power supply, front-panel power switch, or motherboard."
            },

            {
                question:
                    "A computer powers on and fans spin, but nothing appears on the monitor. What should you check first?",

                choices: [
                    "Monitor power, input source, and video cable",
                    "Printer driver",
                    "Browser cookies",
                    "DNS settings"
                ],

                answer: 0,

                type:
                    "Display Hardware Check",

                why:
                    "The computer may be operating normally while the display itself is disconnected, powered off, or using the wrong input.",

                how:
                    "Confirm monitor power, select the correct HDMI or DisplayPort input, and reseat the video cable.",

                next:
                    "If the monitor works with another device, investigate the graphics card, RAM, or system POST process."
            },

            {
                question:
                    "A computer becomes unstable after installing new RAM. What is an appropriate first hardware step?",

                choices: [
                    "Reseat the memory modules",
                    "Replace the mouse",
                    "Clear browser history",
                    "Change the IP address"
                ],

                answer: 0,

                type:
                    "Internal Hardware Check",

                why:
                    "Improperly seated memory can cause crashes, boot failures, and instability.",

                how:
                    "Power down the computer, disconnect power, use proper ESD precautions, and firmly reseat each RAM module.",

                next:
                    "If instability continues, test modules individually or run a memory diagnostic."
            },

            {
                question:
                    "A computer shuts down during demanding games and feels extremely hot. What should you inspect?",

                choices: [
                    "Cooling system and temperatures",
                    "Printer queue",
                    "Web browser bookmarks",
                    "Keyboard language"
                ],

                answer: 0,

                type:
                    "Thermal Hardware Check",

                why:
                    "Modern CPUs and GPUs may throttle or shut down to protect themselves when temperatures become unsafe.",

                how:
                    "Inspect fans, heatsinks, airflow, dust buildup, and temperature-monitoring software.",

                next:
                    "Clean dust, repair failed fans, improve airflow, or inspect thermal paste if appropriate."
            },

            {
                question:
                    "A hard drive repeatedly makes clicking noises and files are becoming inaccessible. What should be prioritized?",

                choices: [
                    "Back up important data and replace the failing drive",
                    "Change the wallpaper",
                    "Install a different browser",
                    "Adjust speaker volume"
                ],

                answer: 0,

                type:
                    "Storage Hardware Check",

                why:
                    "Unusual mechanical noises combined with inaccessible data can indicate an imminent drive failure.",

                how:
                    "Minimize unnecessary use of the drive and copy important data to reliable storage if it is still readable.",

                next:
                    "Replace the drive and restore data from backup."
            },

            {
                question:
                    "A USB keyboard does not work in one USB port but works in another. What does this suggest?",

                choices: [
                    "The original USB port may be faulty",
                    "The keyboard is definitely broken",
                    "DNS has failed",
                    "The monitor cable is loose"
                ],

                answer: 0,

                type:
                    "Hardware Isolation Test",

                why:
                    "Testing the same device in another port helps isolate whether the peripheral or original port is causing the issue.",

                how:
                    "Reconnect the keyboard to multiple known-good USB ports and test another USB device in the questionable port.",

                next:
                    "Inspect drivers or motherboard and USB hardware if the port consistently fails."
            },

            {
                question:
                    "Why should a technician use ESD precautions when working inside a computer?",

                choices: [
                    "Static electricity can damage electronic components",
                    "It improves internet speed",
                    "It clears printer jobs",
                    "It improves monitor resolution"
                ],

                answer: 0,

                type:
                    "Hardware Safety",

                why:
                    "Electrostatic discharge may damage sensitive components even when the discharge is too small for a person to feel.",

                how:
                    "Use an antistatic wrist strap or regularly ground yourself before handling internal components.",

                next:
                    "Handle components by their edges and avoid touching electrical contacts."
            },

            {
                question:
                    "A newly installed graphics card is not detected. What physical checks should be performed first?",

                choices: [
                    "Verify the card is seated correctly and required power cables are connected",
                    "Clear browser cookies",
                    "Restart the printer",
                    "Change DNS servers"
                ],

                answer: 0,

                type:
                    "Internal Hardware Installation Check",

                why:
                    "High-powered graphics cards often require both a secure PCIe connection and separate power connectors.",

                how:
                    "Power off the system, reseat the card, and verify all required PCIe power connectors are securely attached.",

                next:
                    "If hardware installation is correct, check BIOS settings and graphics drivers."
            },

            {
                question:
                    "A computer reports very little free disk space. What should be checked before immediately replacing the drive?",

                choices: [
                    "Disk usage and unnecessary files",
                    "Monitor brightness",
                    "Mouse DPI",
                    "Speaker balance"
                ],

                answer: 0,

                type:
                    "Storage Capacity Check",

                why:
                    "The drive may simply contain unnecessary files rather than being physically defective.",

                how:
                    "Use the operating system's storage tools to identify large files, temporary files, and unused applications.",

                next:
                    "Remove unnecessary data or expand or replace storage if additional capacity is genuinely required."
            },

            {
                question:
                    "Why is testing with a known-good component useful during hardware troubleshooting?",

                choices: [
                    "It helps isolate whether the original component is causing the problem",
                    "It automatically repairs Windows",
                    "It increases internet bandwidth",
                    "It clears DNS records"
                ],

                answer: 0,

                type:
                    "Hardware Isolation Technique",

                why:
                    "Known-good components allow technicians to compare behavior and isolate defective hardware.",

                how:
                    "Substitute one suspected component at a time while keeping other variables unchanged.",

                next:
                    "Replace the defective component once testing confirms the source of the failure."
            }
        ]
    },

    operatingSystems: {
        name:
            "Operating Systems",

        description:
            "Diagnose Windows problems, applications, processes, updates, storage, and system settings.",

        questions: [
            {
                question:
                    "A Windows application freezes and will not close normally. What should you try first?",

                choices: [
                    "Use Task Manager to end the task",
                    "Replace the monitor",
                    "Reset the router",
                    "Replace the keyboard"
                ],

                answer: 0,

                type:
                    "Software / Process Check",

                why:
                    "A single frozen application can often be terminated without restarting the entire computer.",

                how:
                    "Open Task Manager, locate the non-responsive application or process, and choose End Task.",

                next:
                    "Restart the application and investigate updates, corruption, or resource usage if the problem returns."
            },

            {
                question:
                    "A computer is extremely slow and Task Manager shows memory usage near 100%. What should you investigate?",

                choices: [
                    "Applications consuming large amounts of RAM",
                    "Monitor color settings",
                    "Printer paper",
                    "Ethernet cable length"
                ],

                answer: 0,

                type:
                    "Software Resource Check",

                why:
                    "High memory utilization can cause paging and significant system slowdown.",

                how:
                    "Open Task Manager and sort processes by Memory usage.",

                next:
                    "Close unnecessary programs, investigate abnormal processes, or determine whether more RAM is appropriate."
            },

            {
                question:
                    "Windows repeatedly fails after a newly installed driver. What recovery option may help?",

                choices: [
                    "Roll back or uninstall the driver",
                    "Replace the mouse pad",
                    "Clear the printer tray",
                    "Change the monitor cable"
                ],

                answer: 0,

                type:
                    "Driver Troubleshooting",

                why:
                    "A newly installed incompatible or defective driver can cause instability.",

                how:
                    "Open Device Manager, locate the affected device, and use Driver properties to roll back or uninstall the driver.",

                next:
                    "Install a stable driver provided by the hardware manufacturer or Windows Update."
            },

            {
                question:
                    "What Windows tool is commonly used to examine hardware devices and driver problems?",

                choices: [
                    "Device Manager",
                    "Calculator",
                    "Notepad",
                    "Paint"
                ],

                answer: 0,

                type:
                    "System Administration Tool",

                why:
                    "Device Manager displays detected hardware and provides information about drivers and device errors.",

                how:
                    "Search Windows for Device Manager or open it through Computer Management.",

                next:
                    "Inspect warning icons, device status messages, and installed drivers."
            },

            {
                question:
                    "A computer is almost out of storage because of temporary files. Which Windows feature can help?",

                choices: [
                    "Storage settings or Disk Cleanup",
                    "Device Manager",
                    "Task Scheduler only",
                    "Display Settings"
                ],

                answer: 0,

                type:
                    "Operating System Maintenance",

                why:
                    "Windows provides tools specifically designed to locate and remove temporary or unnecessary files.",

                how:
                    "Open Storage settings or Disk Cleanup and review categories before deleting files.",

                next:
                    "If space remains low, investigate large applications, user data, or additional storage."
            },

            {
                question:
                    "A program works for one Windows user account but not another. What does this suggest?",

                choices: [
                    "The problem may involve that user's profile or settings",
                    "The motherboard has failed",
                    "The internet provider is offline",
                    "The monitor is defective"
                ],

                answer: 0,

                type:
                    "User Profile Isolation",

                why:
                    "Different behavior between accounts suggests the computer itself is functional and the problem may be tied to user-specific configuration.",

                how:
                    "Compare application settings, permissions, profile data, and startup items between accounts.",

                next:
                    "Repair application settings or the user profile if the issue is isolated there."
            },

            {
                question:
                    "Why are operating system updates important?",

                choices: [
                    "They can provide security fixes, bug fixes, and compatibility improvements",
                    "They physically repair broken monitors",
                    "They replace damaged Ethernet cables",
                    "They refill printer toner"
                ],

                answer: 0,

                type:
                    "System Maintenance",

                why:
                    "Operating system updates frequently address vulnerabilities and software defects.",

                how:
                    "Use the operating system's update interface and review available updates before deployment.",

                next:
                    "Restart when required and verify that critical applications continue functioning."
            },

            {
                question:
                    "A Windows computer takes an unusually long time to start because many programs launch automatically. Where can these be reviewed?",

                choices: [
                    "Startup Apps or Task Manager",
                    "Printer Properties",
                    "Monitor Settings",
                    "DNS Manager"
                ],

                answer: 0,

                type:
                    "Startup Performance Check",

                why:
                    "Unnecessary startup programs consume system resources and can lengthen startup time.",

                how:
                    "Open Task Manager or Startup Apps in Settings and review programs configured to launch automatically.",

                next:
                    "Disable unnecessary startup items carefully and restart to test performance."
            },

            {
                question:
                    "Before making a major system change, what is a useful precaution?",

                choices: [
                    "Back up important data",
                    "Delete every user file",
                    "Disable all security tools permanently",
                    "Disconnect the monitor"
                ],

                answer: 0,

                type:
                    "System Protection",

                why:
                    "Backups reduce the risk of permanent data loss if troubleshooting or upgrades cause unexpected problems.",

                how:
                    "Confirm important files are copied to reliable backup storage or a managed backup system.",

                next:
                    "Verify the backup is usable before beginning high-risk maintenance."
            },

            {
                question:
                    "A Windows service required by an application is stopped. Which administrative tool can be used to inspect services?",

                choices: [
                    "Services",
                    "Paint",
                    "Calculator",
                    "File Explorer only"
                ],

                answer: 0,

                type:
                    "Operating System Service Check",

                why:
                    "Windows Services allows administrators to inspect and control background services.",

                how:
                    "Open services.msc and locate the required service.",

                next:
                    "Check its status and startup configuration before starting or restarting it."
            }
        ]
    },

    peripherals: {
        name:
            "Printers & Peripherals",

        description:
            "Troubleshoot printers, scanners, USB devices, audio equipment, and other peripherals.",

        questions: [
            {
                question:
                    "A printer has several documents stuck in the queue and will not print new jobs. What should you try?",

                choices: [
                    "Clear the queue and restart the Print Spooler",
                    "Replace the monitor",
                    "Change the DNS server",
                    "Disable Bluetooth"
                ],

                answer: 0,

                type:
                    "Printer Software Check",

                why:
                    "A stuck print job can block all other documents in the queue.",

                how:
                    "Cancel pending jobs and restart the Windows Print Spooler service if necessary.",

                next:
                    "Send a small test page and investigate the printer connection if the problem remains."
            },

            {
                question:
                    "A network printer appears offline for every user. What should be checked first?",

                choices: [
                    "Printer power and network connection",
                    "Each user's monitor",
                    "Every user's keyboard",
                    "Browser history"
                ],

                answer: 0,

                type:
                    "Printer Hardware / Connectivity Check",

                why:
                    "If all users are affected, the issue likely involves the printer itself or its network connection.",

                how:
                    "Verify power, Ethernet or Wi-Fi connection, display messages, and network link indicators.",

                next:
                    "Check the printer's IP address and determine whether it can be reached from the network."
            },

            {
                question:
                    "Only one user cannot print to a printer that works for everyone else. What does this suggest?",

                choices: [
                    "A problem on that user's computer or printer configuration",
                    "The entire building network is down",
                    "The printer has no power",
                    "Every toner cartridge failed"
                ],

                answer: 0,

                type:
                    "Issue Scope Identification",

                why:
                    "Because other users can print successfully, the printer and shared infrastructure are probably operating.",

                how:
                    "Check the affected user's selected printer, queue, driver, and connection.",

                next:
                    "Remove and re-add the printer or reinstall the correct driver if necessary."
            },

            {
                question:
                    "A USB webcam works on one computer but not another. What should you investigate on the failing computer?",

                choices: [
                    "USB port, permissions, and device driver",
                    "Printer toner",
                    "DNS cache only",
                    "Monitor brightness"
                ],

                answer: 0,

                type:
                    "Peripheral Isolation Check",

                why:
                    "The webcam works elsewhere, which indicates that the peripheral itself is probably functional.",

                how:
                    "Try another USB port and inspect Device Manager and privacy permissions.",

                next:
                    "Install or update the webcam driver if the hardware is detected but unusable."
            },

            {
                question:
                    "A user's speakers are connected but there is no sound. What should be checked first?",

                choices: [
                    "Volume, mute status, and selected audio output device",
                    "Printer queue",
                    "IP address",
                    "Hard drive partition"
                ],

                answer: 0,

                type:
                    "Audio Configuration Check",

                why:
                    "Many audio problems result from mute settings or the wrong playback device being selected.",

                how:
                    "Check system volume, application volume, and the selected audio output device.",

                next:
                    "Verify cable connections and inspect the audio device and driver if settings are correct."
            },

            {
                question:
                    "A scanner is powered on but its software cannot detect it. What is a logical first step?",

                choices: [
                    "Check its USB or network connection and driver",
                    "Replace the monitor",
                    "Change DNS servers",
                    "Delete browser cookies"
                ],

                answer: 0,

                type:
                    "Peripheral Connectivity Check",

                why:
                    "The scanning application cannot communicate with hardware that is disconnected or missing a proper driver.",

                how:
                    "Verify the cable or network connection and check whether the scanner appears in Device Manager or installed devices.",

                next:
                    "Install the manufacturer's current scanner driver or scanning software if needed."
            },

            {
                question:
                    "A wireless mouse stops responding. What simple hardware checks should be performed first?",

                choices: [
                    "Battery level, power switch, and USB receiver",
                    "DNS configuration",
                    "Printer spooler",
                    "Monitor input source"
                ],

                answer: 0,

                type:
                    "Peripheral Hardware Check",

                why:
                    "Wireless peripherals frequently fail because of depleted batteries, disabled power switches, or disconnected receivers.",

                how:
                    "Replace or recharge the battery, verify the mouse is switched on, and reseat the USB receiver.",

                next:
                    "Reconnect or pair the device and inspect drivers if the problem continues."
            },

            {
                question:
                    "A printer produces faded pages even though print jobs are sent successfully. What area should be investigated?",

                choices: [
                    "Toner or ink and print hardware",
                    "DNS",
                    "Monitor resolution",
                    "Keyboard layout"
                ],

                answer: 0,

                type:
                    "Printer Output Quality Check",

                why:
                    "Successful communication means the problem is more likely related to consumables or the printer's imaging hardware.",

                how:
                    "Check toner or ink levels and inspect the cartridge, drum, or printhead depending on printer type.",

                next:
                    "Replace consumables or perform manufacturer-recommended cleaning and calibration."
            },

            {
                question:
                    "Why should a technician print a test page after repairing a printer problem?",

                choices: [
                    "To verify that the repair actually restored printing",
                    "To increase network speed",
                    "To test the keyboard",
                    "To update Windows"
                ],

                answer: 0,

                type:
                    "Verification Step",

                why:
                    "Troubleshooting is not complete until the technician confirms that the original problem is resolved.",

                how:
                    "Print a Windows or printer-generated test page and verify output quality.",

                next:
                    "Have the user repeat the original task and document the resolution."
            },

            {
                question:
                    "A USB device repeatedly disconnects from one port but works normally in another. What is the likely next step?",

                choices: [
                    "Investigate the original USB port",
                    "Replace the internet router",
                    "Clear the printer queue",
                    "Change the desktop background"
                ],

                answer: 0,

                type:
                    "Hardware Isolation Check",

                why:
                    "Moving the same device to another port changes the behavior, which points toward the original port rather than the peripheral.",

                how:
                    "Test another known-good USB device in the questionable port and inspect it for damage.",

                next:
                    "Investigate USB drivers or motherboard hardware if the port continues to fail."
            }
        ]
    }
};


/*
    PAGE ELEMENTS
*/

const stageSelection =
    document.getElementById("stageSelection");

const stageCards =
    document.getElementById("stageCards");

const gameBoard =
    document.getElementById("gameBoard");

const stageResults =
    document.getElementById("stageResults");

const overallResults =
    document.getElementById("overallResults");

const stageName =
    document.getElementById("stageName");

const questionCategory =
    document.getElementById("questionCategory");

const questionText =
    document.getElementById("questionText");

const answerContainer =
    document.getElementById("answerContainer");

const commandInput =
    document.getElementById("commandInput");

const feedback =
    document.getElementById("feedback");

const lessonPanel =
    document.getElementById("lessonPanel");

const checkType =
    document.getElementById("checkType");

const whyText =
    document.getElementById("whyText");

const howText =
    document.getElementById("howText");

const nextStepText =
    document.getElementById("nextStepText");

const scoreDisplay =
    document.getElementById("score");

const questionNumberDisplay =
    document.getElementById("questionNumber");

const streakDisplay =
    document.getElementById("streak");

const bestStreakDisplay =
    document.getElementById("bestStreak");

const progressBar =
    document.getElementById("progressBar");

const nextButton =
    document.getElementById("nextButton");

const exitStageButton =
    document.getElementById("exitStageButton");

const returnStagesButton =
    document.getElementById("returnStagesButton");

const replayStageButton =
    document.getElementById("replayStageButton");

const stageRankArt =
    document.getElementById("stageRankArt");

const overallRankArt =
    document.getElementById("overallRankArt");


/*
    GAME STATE
*/

let currentStageKey = null;
let currentQuestionIndex = 0;

let stageScore = 0;
let stageStreak = 0;
let longestStreak = 0;
let correctAnswers = 0;

let displayedAnswers = [];
let questionAnswered = false;

let animationID = 0;

const completedStages = {};

const answerLetters = [
    "A",
    "B",
    "C",
    "D"
];


/*
    ASCII ART ASSIGNMENTS

    These mappings are deliberately explicit so
    each score rank always receives the correct face.
*/

const rankArtIds = {

    /*
        Lowest Rank
        Goofy full-body figure
    */

    "TECHNICIAN IN TRAINING":
        "art-training",

    "IT TECHNICIAN IN TRAINING":
        "art-training",


    /*
        Junior Rank
        Cat
    */

    "JUNIOR TECHNICIAN":
        "art-junior",

    "JUNIOR IT TECHNICIAN":
        "art-junior",


    /*
        Technician Rank
        Gnome Face
    */

    "TECHNICIAN":
        "art-technician",

    "IT TECHNICIAN":
        "art-technician",


    /*
        Advanced Rank
        Serious Operator
    */

    "ADVANCED TECHNICIAN":
        "art-advanced",

    "ADVANCED IT TECHNICIAN":
        "art-advanced",


    /*
        IT Specialist
        Robed Figure
    */

    "IT SPECIALIST":
        "art-specialist",


    /*
        Highest Normal Rank
        Viking / Sword Figure
    */

    "SENIOR IT SPECIALIST":
        "art-senior",


    /*
        Secret Rank ONLY
        Giant Dollar-Sign Face
    */

    "ROOT ADMINISTRATOR":
        "art-root"
};


/*
    GET CORRECT ASCII ART
*/

function getRankArt(rank) {
    const artID =
        rankArtIds[rank];

    if (!artID) {
        return "[ ASCII PROFILE UNAVAILABLE ]";
    }

    const artElement =
        document.getElementById(
            artID
        );

    if (!artElement) {
        return "[ ASCII PROFILE UNAVAILABLE ]";
    }

    return artElement.textContent
        .replace(/^\n/, "")
        .replace(/\n\s*$/, "");
}


/*
    ANIMATION HELPERS
*/

function sleep(milliseconds) {
    return new Promise(
        function (resolve) {
            setTimeout(
                resolve,
                milliseconds
            );
        }
    );
}


async function typeText(
    element,
    text,
    speed = 10,
    animationNumber = animationID
) {
    element.textContent = "";

    for (
        let character = 0;
        character < text.length;
        character++
    ) {
        if (
            animationNumber !==
            animationID
        ) {
            return;
        }

        element.textContent +=
            text[character];

        await sleep(speed);
    }
}


async function typeArt(
    element,
    art,
    animationNumber
) {
    element.textContent = "";

    for (
        let character = 0;
        character < art.length;
        character++
    ) {
        if (
            animationNumber !==
            animationID
        ) {
            return;
        }

        element.textContent +=
            art[character];

        if (
            art[character] === "\n"
        ) {
            await sleep(12);
        } else {
            await sleep(1);
        }
    }
}


async function typeSystemMessages(
    element,
    messages,
    speed = 12,
    animationNumber = animationID
) {
    element.innerHTML = "";

    for (
        let messageIndex = 0;
        messageIndex < messages.length;
        messageIndex++
    ) {
        if (
            animationNumber !==
            animationID
        ) {
            return;
        }

        const line =
            document.createElement(
                "div"
            );

        element.appendChild(
            line
        );

        await typeText(
            line,
            messages[messageIndex],
            speed,
            animationNumber
        );

        await sleep(100);
    }
}


/*
    RANDOMIZE ANSWERS
*/

function shuffleArray(array) {
    const shuffled =
        [...array];

    for (
        let i =
            shuffled.length - 1;

        i > 0;

        i--
    ) {
        const randomIndex =
            Math.floor(
                Math.random() *
                (i + 1)
            );

        const temporary =
            shuffled[i];

        shuffled[i] =
            shuffled[randomIndex];

        shuffled[randomIndex] =
            temporary;
    }

    return shuffled;
}


/*
    MODULE SELECTION
*/

function renderStageSelection() {
    stageCards.innerHTML =
        "";

    Object.keys(stages).forEach(
        function (key) {

            const stage =
                stages[key];


            const card =
                document.createElement(
                    "article"
                );

            card.classList.add(
                "stage-card"
            );


            if (
                completedStages[key]
            ) {
                card.classList.add(
                    "completed"
                );
            }


            const heading =
                document.createElement(
                    "h3"
                );

            heading.textContent =
                "> " +
                stage.name.toUpperCase();


            const description =
                document.createElement(
                    "p"
                );

            description.textContent =
                stage.description;


            const status =
                document.createElement(
                    "div"
                );

            status.classList.add(
                "stage-status"
            );


            if (
                completedStages[key]
            ) {
                const result =
                    completedStages[key];

                status.textContent =
                    "[COMPLETE] " +
                    result.accuracy +
                    "% ACCURACY";

            } else {

                status.textContent =
                    "[READY] 10 QUESTIONS";
            }


            const button =
                document.createElement(
                    "button"
                );

            button.type =
                "button";

            button.classList.add(
                "terminal-button"
            );

            button.textContent =
                completedStages[key]
                    ? "RUN AGAIN"
                    : "RUN MODULE";


            button.addEventListener(
                "click",
                function () {
                    startStage(key);
                }
            );


            card.appendChild(
                heading
            );

            card.appendChild(
                description
            );

            card.appendChild(
                status
            );

            card.appendChild(
                button
            );

            stageCards.appendChild(
                card
            );
        }
    );


    checkOverallCompletion();
}


/*
    START MODULE
*/

function startStage(stageKey) {
    animationID++;

    currentStageKey =
        stageKey;

    currentQuestionIndex =
        0;

    stageScore =
        0;

    stageStreak =
        0;

    longestStreak =
        0;

    correctAnswers =
        0;


    stageSelection.hidden =
        true;

    stageResults.hidden =
        true;

    overallResults.hidden =
        true;

    gameBoard.hidden =
        false;


    stageRankArt.textContent =
        "";

    overallRankArt.textContent =
        "";


    stageName.textContent =
        stages[stageKey]
            .name
            .toUpperCase();


    updateScoreboard();

    displayQuestion();
}


/*
    DISPLAY QUESTION
*/

async function displayQuestion() {
    animationID++;

    const currentAnimation =
        animationID;


    const stage =
        stages[currentStageKey];

    const question =
        stage.questions[
            currentQuestionIndex
        ];


    questionAnswered =
        false;


    questionCategory.textContent =
        stage.name.toUpperCase() +
        " DIAGNOSTIC";


    questionNumberDisplay.textContent =
        (currentQuestionIndex + 1) +
        " / " +
        stage.questions.length;


    const progress =
        (
            currentQuestionIndex /
            stage.questions.length
        ) *
        100;


    progressBar.style.width =
        progress + "%";


    const answers =
        question.choices.map(
            function (
                choice,
                index
            ) {
                return {
                    text:
                        choice,

                    correct:
                        index ===
                        question.answer
                };
            }
        );


    displayedAnswers =
        shuffleArray(
            answers
        );


    questionText.textContent =
        "";

    answerContainer.innerHTML =
        "";

    feedback.textContent =
        "";

    feedback.className =
        "terminal-feedback";

    lessonPanel.hidden =
        true;

    nextButton.hidden =
        true;


    commandInput.disabled =
        true;

    commandInput.value =
        "";

    commandInput.placeholder =
        "Loading diagnostic...";


    await typeText(
        questionText,
        question.question,
        9,
        currentAnimation
    );


    if (
        currentAnimation !==
        animationID
    ) {
        return;
    }


    await sleep(150);


    for (
        let index = 0;

        index <
        displayedAnswers.length;

        index++
    ) {
        if (
            currentAnimation !==
            animationID
        ) {
            return;
        }


        const answer =
            displayedAnswers[index];


        const line =
            document.createElement(
                "div"
            );

        line.classList.add(
            "answer-line"
        );


        answerContainer.appendChild(
            line
        );


        const fullAnswer =
            "[" +
            answerLetters[index] +
            "] " +
            answer.text;


        await typeText(
            line,
            fullAnswer,
            5,
            currentAnimation
        );


        await sleep(80);
    }


    if (
        currentAnimation !==
        animationID
    ) {
        return;
    }


    commandInput.disabled =
        false;

    commandInput.placeholder =
        "Enter A, B, C, or D";

    commandInput.focus();
}


/*
    TERMINAL COMMANDS
*/

function submitCommand(command) {
    const normalized =
        command
            .trim()
            .toLowerCase();


    if (
        normalized === ""
    ) {
        return;
    }


    /*
        SECRET COMMAND
    */

    if (
        normalized ===
        "bypass test"
    ) {
        activateBypass();

        return;
    }


    if (
        normalized ===
        "help"
    ) {
        feedback.textContent =
            "AVAILABLE COMMANDS: A, B, C, D | HELP | CLEAR";

        feedback.className =
            "terminal-feedback terminal-warning";

        commandInput.value =
            "";

        return;
    }


    if (
        normalized ===
        "clear"
    ) {
        feedback.textContent =
            "";

        commandInput.value =
            "";

        return;
    }


    if (
        questionAnswered
    ) {
        feedback.textContent =
            "QUESTION ALREADY COMPLETE. SELECT CONTINUE.";

        feedback.className =
            "terminal-feedback terminal-warning";

        commandInput.value =
            "";

        return;
    }


    const selectedIndex =
        answerLetters.indexOf(
            normalized.toUpperCase()
        );


    if (
        selectedIndex === -1
    ) {
        feedback.textContent =
            "'" +
            command +
            "' is not recognized as a valid response.";

        feedback.className =
            "terminal-feedback incorrect-feedback";

        commandInput.value =
            "";

        return;
    }


    evaluateAnswer(
        selectedIndex
    );
}


/*
    CHECK ANSWER
*/

async function evaluateAnswer(
    selectedIndex
) {
    questionAnswered =
        true;

    commandInput.disabled =
        true;

    commandInput.value =
        "";


    const currentAnimation =
        ++animationID;


    const question =
        stages[currentStageKey]
            .questions[
                currentQuestionIndex
            ];


    const selectedAnswer =
        displayedAnswers[
            selectedIndex
        ];


    const answerLines =
        answerContainer
            .querySelectorAll(
                ".answer-line"
            );


    answerLines.forEach(
        function (
            line,
            index
        ) {
            if (
                displayedAnswers[index]
                    .correct
            ) {
                line.classList.add(
                    "correct"
                );
            }
        }
    );


    if (
        selectedAnswer.correct
    ) {
        stageStreak++;

        correctAnswers++;


        if (
            stageStreak >
            longestStreak
        ) {
            longestStreak =
                stageStreak;
        }


        const streakBonus =
            Math.max(
                0,
                (stageStreak - 1) *
                10
            );


        stageScore +=
            100 +
            streakBonus;


        feedback.className =
            "terminal-feedback correct-feedback";


        const successMessage =
            streakBonus > 0
                ? "[SUCCESS] CORRECT RESPONSE | +100 POINTS | +" +
                  streakBonus +
                  " STREAK BONUS"

                : "[SUCCESS] CORRECT RESPONSE | +100 POINTS";


        await typeText(
            feedback,
            successMessage,
            12,
            currentAnimation
        );

    } else {

        stageStreak =
            0;


        answerLines[
            selectedIndex
        ].classList.add(
            "incorrect"
        );


        feedback.className =
            "terminal-feedback incorrect-feedback";


        await typeText(
            feedback,
            "[FAILED] INCORRECT RESPONSE - REVIEW DIAGNOSTIC REPORT",
            12,
            currentAnimation
        );
    }


    if (
        currentAnimation !==
        animationID
    ) {
        return;
    }


    updateScoreboard();


    await sleep(200);


    lessonPanel.hidden =
        false;


    checkType.textContent =
        "";

    whyText.textContent =
        "";

    howText.textContent =
        "";

    nextStepText.textContent =
        "";


    await typeText(
        checkType,
        question.type,
        6,
        currentAnimation
    );


    await sleep(100);


    await typeText(
        whyText,
        question.why,
        4,
        currentAnimation
    );


    await sleep(100);


    await typeText(
        howText,
        question.how,
        4,
        currentAnimation
    );


    await sleep(100);


    await typeText(
        nextStepText,
        question.next,
        4,
        currentAnimation
    );


    if (
        currentAnimation !==
        animationID
    ) {
        return;
    }


    nextButton.hidden =
        false;
}


/*
    SCORE DISPLAY
*/

function updateScoreboard() {
    scoreDisplay.textContent =
        stageScore;

    streakDisplay.textContent =
        stageStreak;

    bestStreakDisplay.textContent =
        longestStreak;
}


/*
    NEXT QUESTION
*/

function nextQuestion() {
    animationID++;

    currentQuestionIndex++;


    const totalQuestions =
        stages[currentStageKey]
            .questions.length;


    if (
        currentQuestionIndex <
        totalQuestions
    ) {
        displayQuestion();

    } else {

        finishStage();
    }
}


/*
    FINISH MODULE
*/

async function finishStage() {
    animationID++;

    const currentAnimation =
        animationID;


    const stage =
        stages[currentStageKey];


    const totalQuestions =
        stage.questions.length;


    const accuracy =
        Math.round(
            (
                correctAnswers /
                totalQuestions
            ) *
            100
        );


    completedStages[
        currentStageKey
    ] = {
        name:
            stage.name,

        score:
            stageScore,

        correct:
            correctAnswers,

        total:
            totalQuestions,

        accuracy:
            accuracy,

        bestStreak:
            longestStreak
    };


    gameBoard.hidden =
        true;

    stageResults.hidden =
        false;


    const rank =
        determineStageRank(
            accuracy
        );


    document.getElementById(
        "stageResultTitle"
    ).textContent =
        stage.name.toUpperCase() +
        " MODULE COMPLETE";


    document.getElementById(
        "stageFinalScore"
    ).textContent =
        stageScore;


    document.getElementById(
        "stageCorrect"
    ).textContent =
        correctAnswers +
        " / " +
        totalQuestions;


    document.getElementById(
        "stageAccuracy"
    ).textContent =
        accuracy +
        "%";


    document.getElementById(
        "stageBestStreak"
    ).textContent =
        longestStreak;


    document.getElementById(
        "stageRank"
    ).textContent =
        rank;


    stageRankArt.textContent =
        "";


    await sleep(300);


    await typeArt(
        stageRankArt,
        getRankArt(rank),
        currentAnimation
    );
}


/*
    STAGE SCORE RANKS

    0-59:
    Technician in Training
    Full-body ASCII

    60-69:
    Junior Technician
    Cat ASCII

    70-79:
    Technician
    Gnome ASCII

    80-89:
    Advanced Technician
    Operator ASCII

    90-100:
    IT Specialist
    Robed ASCII
*/

function determineStageRank(
    accuracy
) {
    if (
        accuracy >= 90
    ) {
        return "IT SPECIALIST";
    }


    if (
        accuracy >= 80
    ) {
        return "ADVANCED TECHNICIAN";
    }


    if (
        accuracy >= 70
    ) {
        return "TECHNICIAN";
    }


    if (
        accuracy >= 60
    ) {
        return "JUNIOR TECHNICIAN";
    }


    return "TECHNICIAN IN TRAINING";
}


/*
    BACK TO MODULES
*/

function returnToStages() {
    animationID++;


    gameBoard.hidden =
        true;

    stageResults.hidden =
        true;

    overallResults.hidden =
        true;

    stageSelection.hidden =
        false;


    renderStageSelection();
}


/*
    CHECK FULL GAME COMPLETION
*/

function checkOverallCompletion() {
    const stageKeys =
        Object.keys(stages);


    const completedKeys =
        Object.keys(
            completedStages
        );


    if (
        completedKeys.length !==
        stageKeys.length
    ) {
        overallResults.hidden =
            true;

        return;
    }


    showOverallResults();
}


/*
    FINAL RESULTS

    forcedRank exists specifically so
    ROOT ADMINISTRATOR cannot accidentally
    become Senior IT Specialist.
*/

async function showOverallResults(
    forcedRank = null
) {
    overallResults.hidden =
        false;


    const currentAnimation =
        ++animationID;


    const container =
        document.getElementById(
            "overallStageResults"
        );


    container.innerHTML =
        "";


    let totalCorrect =
        0;

    let totalQuestions =
        0;


    Object.keys(stages).forEach(
        function (key) {

            const result =
                completedStages[key];


            totalCorrect +=
                result.correct;

            totalQuestions +=
                result.total;


            const row =
                document.createElement(
                    "div"
                );


            row.classList.add(
                "overall-stage-row"
            );


            row.innerHTML =
                "<strong>" +
                result.name.toUpperCase() +
                "</strong>" +

                "<span>" +
                result.correct +
                "/" +
                result.total +
                " CORRECT</span>" +

                "<span>" +
                result.accuracy +
                "%</span>" +

                "<span>STREAK: " +
                result.bestStreak +
                "</span>";


            container.appendChild(
                row
            );
        }
    );


    const overallAccuracyValue =
        Math.round(
            (
                totalCorrect /
                totalQuestions
            ) *
            100
        );


    /*
        ROOT skips normal rank calculation.
    */

    const rank =
        forcedRank !== null
            ? forcedRank
            : determineOverallRank(
                overallAccuracyValue
            );


    document.getElementById(
        "overallAccuracy"
    ).textContent =
        overallAccuracyValue +
        "%";


    document.getElementById(
        "overallRank"
    ).textContent =
        rank;


    overallRankArt.textContent =
        "";


    await sleep(300);


    await typeArt(
        overallRankArt,
        getRankArt(rank),
        currentAnimation
    );
}


/*
    FINAL GAME RANKS

    Below 70:
    Training Face

    70-79:
    Junior / Cat

    80-89:
    Technician / Gnome

    90-94:
    Advanced / Operator

    95-100:
    Senior IT Specialist / Viking

    ROOT is NEVER returned here.
*/

function determineOverallRank(
    accuracy
) {
    if (
        accuracy >= 95
    ) {
        return "SENIOR IT SPECIALIST";
    }


    if (
        accuracy >= 90
    ) {
        return "ADVANCED IT TECHNICIAN";
    }


    if (
        accuracy >= 80
    ) {
        return "IT TECHNICIAN";
    }


    if (
        accuracy >= 70
    ) {
        return "JUNIOR IT TECHNICIAN";
    }


    return "IT TECHNICIAN IN TRAINING";
}


/*
    SECRET EASTER EGG

    This path NEVER calls the normal
    score ranking function.

    Therefore:
    ROOT ADMINISTRATOR
    always gets art-root.
*/

async function activateBypass() {
    animationID++;

    const bypassAnimation =
        animationID;


    commandInput.disabled =
        true;

    questionAnswered =
        true;


    feedback.className =
        "terminal-feedback correct-feedback";


    await typeSystemMessages(
        feedback,
        [
            "> BYPASS TEST",
            "[OVERRIDE REQUEST DETECTED]",
            "Authenticating administrator...",
            "Access token accepted.",
            "Disabling assessment safeguards...",
            "Injecting technician credentials...",
            "Completing training modules...",
            "[ACCESS GRANTED]"
        ],
        15,
        bypassAnimation
    );


    if (
        bypassAnimation !==
        animationID
    ) {
        return;
    }


    /*
        Set every module to complete.
    */

    Object.keys(stages).forEach(
        function (key) {

            completedStages[key] = {
                name:
                    stages[key].name,

                score:
                    1337,

                correct:
                    10,

                total:
                    10,

                accuracy:
                    100,

                bestStreak:
                    10
            };
        }
    );


    await sleep(500);


    /*
        Hide normal game screens.
    */

    gameBoard.hidden =
        true;

    stageResults.hidden =
        true;

    stageSelection.hidden =
        true;

    overallResults.hidden =
        false;


    /*
        Remove older bypass message
        if Easter egg was already used.
    */

    const previousMessage =
        document.getElementById(
            "bypassMessage"
        );


    if (
        previousMessage
    ) {
        previousMessage.remove();
    }


    const message =
        document.createElement(
            "div"
        );


    message.id =
        "bypassMessage";


    message.classList.add(
        "bypass-screen"
    );


    message.innerHTML =
        "&gt; SYSTEM OVERRIDE SUCCESSFUL<br>" +
        "&gt; ASSESSMENT STATUS: BYPASSED<br>" +
        "&gt; ALL TRAINING MODULES: COMPLETE<br>" +
        "&gt; ACCESS LEVEL: ROOT ADMINISTRATOR";


    overallResults.prepend(
        message
    );


    /*
        FORCE ROOT.

        This completely bypasses
        Senior IT Specialist.
    */

    await showOverallResults(
        "ROOT ADMINISTRATOR"
    );
}


/*
    ENTER KEY
*/

commandInput.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Enter"
        ) {
            submitCommand(
                commandInput.value
            );
        }
    }
);


/*
    BUTTON EVENTS
*/

nextButton.addEventListener(
    "click",
    nextQuestion
);


exitStageButton.addEventListener(
    "click",
    returnToStages
);


returnStagesButton.addEventListener(
    "click",
    returnToStages
);


replayStageButton.addEventListener(
    "click",
    function () {
        startStage(
            currentStageKey
        );
    }
);


/*
    START
*/

renderStageSelection();