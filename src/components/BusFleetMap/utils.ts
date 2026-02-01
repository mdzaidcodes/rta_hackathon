export const getStatusColor = (status: 'on-time' | 'delayed' | 'early') => {
  switch (status) {
    case 'on-time': return 'text-green-400';
    case 'delayed': return 'text-red-400';
    case 'early': return 'text-blue-400';
    default: return 'text-muted-foreground';
  }
};

export const getStatusBg = (status: 'on-time' | 'delayed' | 'early') => {
  switch (status) {
    case 'on-time': return 'border-green-500/50';
    case 'delayed': return 'border-red-500/50';
    case 'early': return 'border-blue-500/50';
    default: return 'border-border';
  }
};

export const getStatusLabel = (status: 'on-time' | 'delayed' | 'early') => {
  switch (status) {
    case 'on-time': return 'On Time';
    case 'delayed': return 'Delayed';
    case 'early': return 'Early';
    default: return status;
  }
};
