import React from "react";
import { BarChart3 } from "lucide-react";

interface PlaceholderTabProps {
  title: string;
  description: string;
}

export const PlaceholderTab: React.FC<PlaceholderTabProps> = ({
  title,
  description,
}) => (
  <div className="flex items-center justify-center h-96 bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800">
    <div className="text-center text-gray-400">
      <BarChart3 size={48} className="mx-auto mb-4 opacity-50" />
      <h3 className="text-xl font-semibold text-gray-300 mb-2">{title}</h3>
      <p>{description}</p>
    </div>
  </div>
);
