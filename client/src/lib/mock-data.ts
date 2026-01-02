
export interface FalcoAlert {
  id: string;
  time: string;
  rule: string;
  priority: 'Critical' | 'Error' | 'Warning' | 'Notice' | 'Info';
  output: string;
  tags: string[];
  source: string;
  hostname: string;
}

export const MOCK_ALERTS: FalcoAlert[] = [
  {
    id: 'evt-001',
    time: '2025-01-02T14:23:01Z',
    rule: 'Terminal shell in container',
    priority: 'Critical',
    output: 'A shell was spawned in a container with an attached terminal (user=root k8s.pod=nginx-deployment-5c68f6d9f-w8x9z container=nginx image=nginx:latest)',
    tags: ['container', 'mitre_execution', 'shell'],
    source: 'syscall',
    hostname: 'k8s-node-1'
  },
  {
    id: 'evt-002',
    time: '2025-01-02T14:22:45Z',
    rule: 'Write below binary dir',
    priority: 'Error',
    output: 'File below a known binary directory opened for writing (user=root command=touch /bin/malware file=/bin/malware k8s.pod=payment-service-8f7d9c6b-2h4j5)',
    tags: ['filesystem', 'mitre_persistence'],
    source: 'syscall',
    hostname: 'k8s-node-2'
  },
  {
    id: 'evt-003',
    time: '2025-01-02T14:15:30Z',
    rule: 'Sensitive Mount',
    priority: 'Warning',
    output: 'Container started with sensitive volume mount (user=kube-system k8s.pod=debug-pod-1 mount=/etc/shadow)',
    tags: ['container', 'cis', 'security'],
    source: 'k8s_audit',
    hostname: 'k8s-master'
  },
  {
    id: 'evt-004',
    time: '2025-01-02T14:10:12Z',
    rule: 'Outbound Connection to C2',
    priority: 'Critical',
    output: 'Unexpected outbound connection to external IP (command=curl 192.168.1.50:8080 k8s.pod=frontend-app-7b89c5f2-9k8l7)',
    tags: ['network', 'mitre_exfiltration'],
    source: 'syscall',
    hostname: 'k8s-node-1'
  },
  {
    id: 'evt-005',
    time: '2025-01-02T14:05:00Z',
    rule: 'K8s Secret Access',
    priority: 'Notice',
    output: 'Service Account accessing secrets (user=system:serviceaccount:default:default k8s.resource=secrets)',
    tags: ['k8s', 'mitre_credential_access'],
    source: 'k8s_audit',
    hostname: 'k8s-master'
  },
  {
    id: 'evt-006',
    time: '2025-01-02T14:01:22Z',
    rule: 'Privilege Escalation Attempt',
    priority: 'Critical',
    output: 'Privileged container started (user=root k8s.pod=priv-pod-test image=ubuntu:latest privileged=true)',
    tags: ['container', 'mitre_privilege_escalation'],
    source: 'k8s_audit',
    hostname: 'k8s-node-3'
  },
  {
    id: 'evt-007',
    time: '2025-01-02T13:55:10Z',
    rule: 'Modify Shell Configuration',
    priority: 'Error',
    output: 'Shell configuration file modified (user=root command=echo "alias ls=rm" >> /root/.bashrc)',
    tags: ['filesystem', 'mitre_persistence'],
    source: 'syscall',
    hostname: 'k8s-node-2'
  },
  {
    id: 'evt-008',
    time: '2025-01-02T13:45:00Z',
    rule: 'Unexpected K8s User',
    priority: 'Warning',
    output: 'Unexpected user authenticating to K8s API (user=dev-user-temp groups=system:masters)',
    tags: ['k8s', 'user', 'mitre_initial_access'],
    source: 'k8s_audit',
    hostname: 'k8s-master'
  }
];

export const MOCK_STATS = {
  totalEvents: 1420,
  critical: 15,
  error: 42,
  warning: 156,
  nodes: 5,
  pods: 34
};

export const SEVERITY_COLORS = {
  Critical: 'text-destructive border-destructive/50 bg-destructive/10',
  Error: 'text-orange-500 border-orange-500/50 bg-orange-500/10',
  Warning: 'text-yellow-400 border-yellow-400/50 bg-yellow-400/10',
  Notice: 'text-blue-400 border-blue-400/50 bg-blue-400/10',
  Info: 'text-slate-400 border-slate-400/50 bg-slate-400/10',
};
