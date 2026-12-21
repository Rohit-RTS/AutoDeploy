export const deploymentActivity = [
  { day: "Mon", successful: 8, failed: 1 },
  { day: "Tue", successful: 11, failed: 0 },
  { day: "Wed", successful: 10, failed: 2 },
  { day: "Thu", successful: 14, failed: 0 },
  { day: "Fri", successful: 11, failed: 1 },
  { day: "Sat", successful: 16, failed: 0 },
  { day: "Sun", successful: 13, failed: 1 },
];

export const infrastructureHealth = {
  score: 98,
  uptime: "99.98%",
  responseTime: "42 ms",
  lastChecked: "Just now",
  status: "Healthy",
};

export const recentDeployments = [
  {
    id: 1,
    project: "Campus Club Portal",
    environment: "Production",
    branch: "main",
    status: "Success",
    duration: "1m 24s",
    deployed: "4 min ago",
  },
  {
    id: 2,
    project: "Portfolio Website",
    environment: "Staging",
    branch: "develop",
    status: "Success",
    duration: "48s",
    deployed: "15 min ago",
  },
  {
    id: 3,
    project: "Chaiway Website",
    environment: "Production",
    branch: "main",
    status: "Failed",
    duration: "32s",
    deployed: "1 hour ago",
  },
  {
    id: 4,
    project: "AutoDeploy Dashboard",
    environment: "Development",
    branch: "feature/dashboard",
    status: "Running",
    duration: "Running",
    deployed: "Just now",
  },
];


export const servers = [
  {
    id: 1,
    name: "Production EC2",
    ip: "13.201.xx.xx",
    region: "Mumbai",
    status: "Online",
    cpu: 42,
    memory: 68,
    disk: 54,
  },
  {
    id: 2,
    name: "Staging EC2",
    ip: "13.202.xx.xx",
    region: "Mumbai",
    status: "Online",
    cpu: 25,
    memory: 45,
    disk: 32,
  },
  {
    id: 3,
    name: "Development Server",
    ip: "Not available",
    region: "Local",
    status: "Offline",
    cpu: null,
    memory: null,
    disk: null,
  },
];



