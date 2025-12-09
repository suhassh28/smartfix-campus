import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ComplaintCategory, categoryLabels, categoryIcons } from "@/types/complaint";
import { Camera, X, Send, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ComplaintFormProps {
  onSubmit: (data: {
    title: string;
    description: string;
    category: ComplaintCategory;
    images: File[];
  }) => void;
  isLoading?: boolean;
}

export function ComplaintForm({ onSubmit, isLoading }: ComplaintFormProps) {
  const { toast } = useToast();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<ComplaintCategory | "">("");
  const [images, setImages] = useState<File[]>([]);
  const [aiSuggestion, setAiSuggestion] = useState<ComplaintCategory | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (images.length + files.length > 3) {
      toast({
        title: "Maximum 3 images allowed",
        variant: "destructive",
      });
      return;
    }
    setImages([...images, ...files]);
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const detectCategory = () => {
    const text = `${title} ${description}`.toLowerCase();
    
    if (text.includes("fan") || text.includes("light") || text.includes("power") || text.includes("electric") || text.includes("switch")) {
      setAiSuggestion("electricity");
    } else if (text.includes("water") || text.includes("tap") || text.includes("pipe") || text.includes("drain") || text.includes("plumb") || text.includes("leak")) {
      setAiSuggestion("water");
    } else if (text.includes("wifi") || text.includes("internet") || text.includes("network") || text.includes("connection") || text.includes("slow")) {
      setAiSuggestion("wifi");
    } else if (text.includes("clean") || text.includes("dirty") || text.includes("garbage") || text.includes("dust") || text.includes("wash")) {
      setAiSuggestion("cleanliness");
    } else if (text.includes("repair") || text.includes("broken") || text.includes("door") || text.includes("window") || text.includes("furniture")) {
      setAiSuggestion("maintenance");
    } else if (description.length > 10) {
      setAiSuggestion("other");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !category) {
      toast({
        title: "Please fill all required fields",
        variant: "destructive",
      });
      return;
    }
    onSubmit({ title, description, category, images });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Complaint Title *</Label>
        <Input
          id="title"
          placeholder="Brief title of your issue..."
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            detectCategory();
          }}
          className="h-11"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description *</Label>
        <Textarea
          id="description"
          placeholder="Describe the issue in detail..."
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            detectCategory();
          }}
          rows={4}
          className="resize-none"
        />
      </div>

      <div className="space-y-2">
        <Label>Category *</Label>
        {aiSuggestion && !category && (
          <div className="flex items-center gap-2 p-3 bg-primary/5 rounded-lg border border-primary/20 mb-2 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm">
              AI suggests: <strong>{categoryLabels[aiSuggestion]}</strong>
            </span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setCategory(aiSuggestion)}
              className="ml-auto"
            >
              Use this
            </Button>
          </div>
        )}
        <Select value={category} onValueChange={(v) => setCategory(v as ComplaintCategory)}>
          <SelectTrigger className="h-11">
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(categoryLabels).map(([key, label]) => (
              <SelectItem key={key} value={key}>
                <span className="flex items-center gap-2">
                  <span>{categoryIcons[key as ComplaintCategory]}</span>
                  {label}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Upload Images (Max 3)</Label>
        <div className="flex flex-wrap gap-3">
          {images.map((image, index) => (
            <div key={index} className="relative group">
              <img
                src={URL.createObjectURL(image)}
                alt={`Upload ${index + 1}`}
                className="w-20 h-20 rounded-lg object-cover border border-border"
              />
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute -top-2 -right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
          {images.length < 3 && (
            <label className="w-20 h-20 rounded-lg border-2 border-dashed border-border hover:border-primary hover:bg-primary/5 flex flex-col items-center justify-center cursor-pointer transition-colors">
              <Camera className="w-6 h-6 text-muted-foreground" />
              <span className="text-xs text-muted-foreground mt-1">Add</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          )}
        </div>
      </div>

      <Button type="submit" variant="hero" size="lg" className="w-full" disabled={isLoading}>
        {isLoading ? (
          "Submitting..."
        ) : (
          <>
            Submit Complaint
            <Send className="w-4 h-4 ml-2" />
          </>
        )}
      </Button>
    </form>
  );
}
