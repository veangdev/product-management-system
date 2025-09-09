import React from "react";
import { Bell, ChevronDown } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface HeaderProps {
  title?: string;
  count?: number;
  profile?: string;
}

function Header({
  count = 1,
  title = "Product",
  profile = "/profile.jpg",
}: HeaderProps) {
  return (
    <header className="flex items-center justify-between gap-4 border-b bg-background p-4 px-8">
      <h1 className="text-xl font-medium text-title">{title}</h1>

      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          className="h-8 gap-1 bg-peach-transparent hover:bg-peach-transparent text-title"
        >
          Nik Shop
          <ChevronDown className="h-4 w-4" />
        </Button>

        <div className="relative">
          <Button variant="ghost" size="icon">
            <Bell className="h-6.5 w-6.5 text-primary" />
          </Button>
          <Badge className="absolute -right-0.25 -top-0.25 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-warning p-0 text-xs hover:bg-warning">
            {count}
          </Badge>
        </div>

        <Avatar className="h-8 w-8 rounded-lg">
          <AvatarImage src={profile} alt="User" />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}

export default React.memo(Header);
