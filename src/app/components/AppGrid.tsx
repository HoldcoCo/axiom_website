import { ImageWithFallback } from './figma/ImageWithFallback';
import {
  DollarSign,
  Package,
  ShoppingCart,
  Users,
  UserCircle,
  Calendar,
  TrendingUp,
  FileText,
  Briefcase,
  Mail,
  Phone,
  MessageSquare,
  Truck,
  Settings,
  BarChart3,
  Globe,
  Clock,
  ShoppingBag,
  Receipt,
  Store,
} from 'lucide-react';

const apps = [
  {
    icon: ShoppingCart,
    name: 'Sales',
    description: 'Close deals faster with smart sales tools',
    image: 'https://images.unsplash.com/photo-1771226281066-88bbbfb11e89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdlb21ldHJpYyUyMHBhdHRlcm4lMjBibHVlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzYyNTM5Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: Users,
    name: 'CRM',
    description: 'Build lasting customer relationships',
    image: 'https://images.unsplash.com/photo-1775057238082-2038224c79b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG5ldHdvcmslMjBjb25uZWN0aW9uJTIwZGlnaXRhbHxlbnwxfHx8fDE3NzYyNTM5Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: DollarSign,
    name: 'Accounting',
    description: 'Keep your finances organized and accurate',
    image: 'https://images.unsplash.com/photo-1765046255479-669cf07a0230?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRhdGElMjB2aXN1YWxpemF0aW9uJTIwbWluaW1hbGlzdHxlbnwxfHx8fDE3NzYyNTM5Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: Package,
    name: 'Inventory',
    description: 'Track stock levels in real-time',
    image: 'https://images.unsplash.com/photo-1771189956777-575006b6b145?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHRlY2hub2xvZ3klMjBjaXJjdWl0JTIwYm9hcmR8ZW58MXx8fHwxNzc2MjUzOTI5fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: ShoppingBag,
    name: 'Point of Sale',
    description: 'Streamline checkout and payments',
    image: 'https://images.unsplash.com/photo-1771814565043-5670312fd3fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYWRpZW50JTIwbW9kZXJuJTIwZGlnaXRhbHxlbnwxfHx8fDE3NzYyNTM5Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: Briefcase,
    name: 'Manufacturing',
    description: 'Optimize production workflows',
    image: 'https://images.unsplash.com/photo-1774360502057-a934d7d0ce60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMDNkJTIwcmVuZGVyJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzYyNTM5MzB8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: Truck,
    name: 'Purchase',
    description: 'Manage procurement efficiently',
    image: 'https://images.unsplash.com/photo-1762264644154-915d21944d79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGxpZ2h0JTIwdHJhaWxzJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzYyNTM5MzB8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: UserCircle,
    name: 'HR',
    description: 'Empower your team and talent',
    image: 'https://images.unsplash.com/photo-1771793079133-760fc4ecde31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRpZ2l0YWwlMjB3YXZlcyUyMHBhdHRlcm58ZW58MXx8fHwxNzc2MjUzOTMwfDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: Calendar,
    name: 'Project',
    description: 'Plan and deliver projects on time',
    image: 'https://images.unsplash.com/photo-1771015138422-819587ae7011?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHBhcnRpY2xlcyUyMHRlY2hub2xvZ3klMjBuZXR3b3JrfGVufDF8fHx8MTc3NjI1MzkzMXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: TrendingUp,
    name: 'Marketing',
    description: 'Grow your audience and engagement',
    image: 'https://images.unsplash.com/photo-1689443111384-1cf214df988a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGZ1dHVyaXN0aWMlMjB0ZWNobm9sb2d5JTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NzYyNTM5MzF8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: Globe,
    name: 'Website',
    description: 'Create stunning web experiences',
    image: 'https://images.unsplash.com/photo-1771814536262-3c1320c8e9ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGJsdWUlMjBwdXJwbGUlMjBncmFkaWVudCUyMHRlY2h8ZW58MXx8fHwxNzc2MjUzOTMxfDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: Mail,
    name: 'Email Marketing',
    description: 'Reach customers with targeted campaigns',
    image: 'https://images.unsplash.com/photo-1752436164278-8a18e04fe5da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGN5YmVyJTIwZGlnaXRhbCUyMHBhdHRlcm58ZW58MXx8fHwxNzc2MjUzOTMyfDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: MessageSquare,
    name: 'Live Chat',
    description: 'Support customers in real-time',
    image: 'https://images.unsplash.com/photo-1761599821310-da0d6356b4f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG1hdHJpeCUyMGNvZGUlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NjI1MzkzMnww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: Phone,
    name: 'VoIP',
    description: 'Make calls from anywhere',
    image: 'https://images.unsplash.com/photo-1773558057883-c15a220761ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG5lb24lMjBsaWdodHMlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NjI1MzkzMnww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: FileText,
    name: 'Documents',
    description: 'Organize and share files securely',
    image: 'https://images.unsplash.com/photo-1775475668651-0081be1e44e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGhvbG9ncmFwaGljJTIwdGVjaG5vbG9neSUyMHN1cmZhY2V8ZW58MXx8fHwxNzc2MjUzOTMzfDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: BarChart3,
    name: 'Reporting',
    description: 'Gain insights with powerful analytics',
    image: 'https://images.unsplash.com/photo-1717096761806-f104fba1f182?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHdpcmVmcmFtZSUyMDNkJTIwZGlnaXRhbHxlbnwxfHx8fDE3NzYyNTM5MzN8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: Clock,
    name: 'Time Tracking',
    description: 'Monitor hours and productivity',
    image: 'https://images.unsplash.com/photo-1762279389042-9439bfb6c155?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRhcmslMjB0ZWNobm9sb2d5JTIwcGF0dGVybnxlbnwxfHx8fDE3NzYyNTM5MzR8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: Settings,
    name: 'Automation',
    description: 'Streamline workflows automatically',
    image: 'https://images.unsplash.com/photo-1769613547913-7172c7cd772c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdsYXNzJTIwbW9ycGhpc20lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NjI1MzkzNHww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: Receipt,
    name: 'Expenses',
    description: 'Manage and track expenses effortlessly',
    image: 'https://images.unsplash.com/photo-1737505598998-693328b57ae3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG1pbmltYWwlMjBnZW9tZXRyaWMlMjB0ZWNofGVufDF8fHx8MTc3NjI1MzkzNHww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: Store,
    name: 'eCommerce',
    description: 'Build and grow your online store',
    image: 'https://images.unsplash.com/photo-1709653600438-08b8088fe0c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGNvbG9yZnVsJTIwdGVjaG5vbG9neSUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzc2MjUzOTM1fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
];

export function AppGrid() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light text-gray-900 dark:text-white mb-3 transition-colors duration-300">
              <span className="font-semibold">Open Source</span> apps for every business need
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 transition-colors duration-300">
              The only platform you'll ever need to run your business
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-12">
            {apps.map((app, index) => (
              <div
                key={index}
                className="group bg-white dark:bg-gray-700 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-600 hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                <div className="aspect-[4/3] bg-gray-100 dark:bg-gray-600 relative">
                  <ImageWithFallback
                    src={app.image}
                    alt={app.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent">
                    <div className="absolute bottom-0 left-0 p-4">
                      <div className="flex items-center gap-2 mb-1">
                        <app.icon className="w-5 h-5 text-white" />
                        <h3 className="font-semibold text-white">
                          {app.name}
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                    <p className="text-sm text-white text-center">
                      {app.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-300 mb-4 transition-colors duration-300">And many more...</p>
            <button className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium inline-flex items-center gap-2 transition-colors duration-200">
              Explore all apps
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
