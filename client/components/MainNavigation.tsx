import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  BarChart3,
  Bot,
  Brain,
  ChevronDown,
  Database,
  FileText,
  Globe,
  Home,
  Image,
  Languages,
  MessageSquare,
  Mic,
  Search,
  Settings,
  TrendingUp,
  User,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

const navigationItems = [
  {
    title: "الرئيسية",
    href: "/",
    icon: Home,
  },
  {
    title: "لو��ة التحكم",
    href: "/dashboard",
    icon: BarChart3,
  },
  {
    title: "خدمات الذكاء الاصطناعي",
    icon: Brain,
    children: [
      { title: "الترجمة الذكية", href: "/ai/translation", icon: Languages },

      { title: "استخراج الكيانات", href: "/entity-recognition", icon: Search },

      { title: "التعرف على الكلام", href: "/ai/speech", icon: Mic },
      { title: "المساعد الذكي", href: "/ai/assistant", icon: MessageSquare },
    ],
  },
  {
    title: "تحليل البيانات",
    href: "/analytics",
    icon: TrendingUp,
  },
  {
    title: "قاعدة البيانات",
    href: "/database",
    icon: Database,
  },
  {
    title: "البحث الذكي",
    href: "/search",
    icon: Search,
  },
];

export function MainNavigation() {
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link
                to="/"
                className="flex items-center space-x-3 rtl:space-x-reverse"
              >
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Zap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  منصة الذكاء
                </span>
              </Link>
            </div>

            {/* Navigation Items */}
            <div className="hidden md:mr-6 rtl:md:ml-6 rtl:md:mr-0 md:flex md:space-x-8 rtl:space-x-reverse">
              {navigationItems.map((item) => {
                if (item.children) {
                  return (
                    <DropdownMenu
                      key={item.title}
                      open={openDropdown === item.title}
                      onOpenChange={(open) =>
                        setOpenDropdown(open ? item.title : null)
                      }
                    >
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          className="h-16 px-3 rounded-none border-b-2 border-transparent hover:border-blue-500 transition-colors"
                        >
                          <item.icon className="ml-1 rtl:mr-1 rtl:ml-0 h-4 w-4" />
                          {item.title}
                          <ChevronDown className="ml-1 rtl:mr-1 rtl:ml-0 h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-56">
                        {item.children.map((child) => (
                          <DropdownMenuItem key={child.href} asChild>
                            <Link
                              to={child.href}
                              className="flex items-center w-full"
                            >
                              <child.icon className="ml-2 rtl:mr-2 rtl:ml-0 h-4 w-4" />
                              {child.title}
                            </Link>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  );
                }

                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={cn(
                      "inline-flex items-center px-3 h-16 text-sm font-medium border-b-2 transition-colors",
                      isActive
                        ? "border-blue-500 text-blue-600 dark:text-blue-400"
                        : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300",
                    )}
                  >
                    <item.icon className="ml-1 rtl:mr-1 rtl:ml-0 h-4 w-4" />
                    {item.title}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  <Globe className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                  العربية
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>العربية</DropdownMenuItem>
                <DropdownMenuItem>English</DropdownMenuItem>
                <DropdownMenuItem>Français</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-8 w-8 rounded-full"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/avatars/01.png" alt="@user" />
                    <AvatarFallback>
                      <User className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuItem>
                  <User className="ml-2 rtl:mr-2 rtl:ml-0 h-4 w-4" />
                  <span>الملف الشخصي</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="ml-2 rtl:mr-2 rtl:ml-0 h-4 w-4" />
                  <span>الإعدادات</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <span>تسجيل الخروج</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
}
