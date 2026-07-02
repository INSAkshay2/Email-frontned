import { Activity, Mail, Zap, ServerCrash } from 'lucide-react';

export function Dashboard() {
  const stats = [
    { title: "Total Processed", value: "24.5M", change: "+12%", icon: Mail },
    { title: "p95 Latency", value: "142ms", change: "-18ms", icon: Zap },
    { title: "Delivery Rate", value: "99.8%", change: "+0.2%", icon: Activity },
    { title: "Circuit Breaker Events", value: "0", change: "0", icon: ServerCrash },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 w-full flex-1">
      <div className="mb-12 animate-fade-rise">
        <h2 className="text-3xl text-foreground font-normal mb-2" style={{ fontFamily: "'Instrument Serif', serif" }}>
          Platform <em className="not-italic text-muted-foreground">Telemetry</em>
        </h2>
        <p className="text-muted-foreground text-sm">Real-time metrics from the production cluster.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 animate-fade-rise-delay">
        {stats.map((stat, idx) => (
          <div key={idx} className="p-6 rounded-2xl border border-border/50 bg-secondary/10 backdrop-blur-md">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 rounded-lg bg-background/50 border border-border">
                <stat.icon className="w-5 h-5 text-foreground" />
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-green-500/10 text-green-400' : stat.change.startsWith('-') ? 'bg-blue-500/10 text-blue-400' : 'bg-muted text-muted-foreground'}`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-3xl font-light text-foreground mb-1">{stat.value}</h3>
            <p className="text-sm text-muted-foreground">{stat.title}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-rise-delay-2">
        <div className="lg:col-span-2 p-6 rounded-2xl border border-border/50 bg-secondary/10 backdrop-blur-md min-h-[300px] flex flex-col">
          <h3 className="text-lg font-medium text-foreground mb-6">Throughput (Req/sec)</h3>
          <div className="flex-1 border-b border-l border-border/50 relative flex items-end">
             {/* Mock chart bars */}
             <div className="absolute inset-0 flex items-end justify-between px-2 pb-px opacity-70">
                {[40, 60, 45, 80, 50, 90, 75, 85, 60, 100, 70, 85].map((height, i) => (
                  <div key={i} className="w-[6%] bg-gradient-to-t from-primary/20 to-primary/60 rounded-t-sm transition-all duration-1000 ease-in-out hover:to-primary" style={{ height: `${height}%` }}></div>
                ))}
             </div>
          </div>
        </div>
        <div className="p-6 rounded-2xl border border-border/50 bg-secondary/10 backdrop-blur-md min-h-[300px]">
           <h3 className="text-lg font-medium text-foreground mb-6">Recent Jobs (BullMQ)</h3>
           <div className="space-y-4">
              {[
                { id: "job-8923", status: "completed", time: "2s ago" },
                { id: "job-8924", status: "completed", time: "5s ago" },
                { id: "job-8925", status: "processing", time: "Just now" },
                { id: "job-8926", status: "processing", time: "Just now" },
              ].map((job, i) => (
                <div key={i} className="flex justify-between items-center p-3 rounded-lg bg-background/30 border border-border/30">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${job.status === 'completed' ? 'bg-green-400' : 'bg-blue-400 animate-pulse'}`} />
                    <span className="text-sm text-foreground font-mono">{job.id}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{job.time}</span>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}
