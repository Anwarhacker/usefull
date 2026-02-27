"use client";

import { useState, useEffect } from "react";
import { X, Plus, Edit2, Check } from "lucide-react";
import Button from "./Button";

const TagManager = ({ isOpen, onClose, tags = [], onSave }) => {
  const [localTags, setLocalTags] = useState(tags);
  const [newTag, setNewTag] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [existingTags, setExistingTags] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setLocalTags(tags);
      fetchExistingTags();
    }
  }, [isOpen, tags]);

  const fetchExistingTags = async () => {
    try {
      const response = await fetch("/api/tags");
      if (response.ok) {
        const data = await response.json();
        setExistingTags(data);
      }
    } catch (error) {
      console.error("Error fetching tags:", error);
    }
  };

  const filteredSuggestions = existingTags.filter(
    (tag) =>
      tag.toLowerCase().includes(newTag.toLowerCase()) &&
      !localTags.includes(tag) &&
      newTag.trim() !== "",
  );

  if (!isOpen) return null;

  const handleAddTag = (tagToAdd = newTag) => {
    const trimmed = tagToAdd.trim();
    if (trimmed && !localTags.includes(trimmed)) {
      setLocalTags([...localTags, trimmed]);
      setNewTag("");
      setShowSuggestions(false);
    }
  };

  const handleRemoveTag = (index) => {
    setLocalTags(localTags.filter((_, i) => i !== index));
  };

  const startEdit = (index) => {
    setEditingIndex(index);
    setEditValue(localTags[index]);
  };

  const saveEdit = () => {
    const trimmed = editValue.trim();
    if (trimmed && !localTags.includes(trimmed)) {
      const updated = [...localTags];
      updated[editingIndex] = trimmed;
      setLocalTags(updated);
    }
    setEditingIndex(null);
    setEditValue("");
  };

  const handleSave = () => {
    onSave(localTags);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-card border border-card-hover rounded-lg p-6 w-full max-w-md shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Manage Tags</h3>
          <button
            onClick={onClose}
            className="text-secondary hover:text-foreground"
          >
            <X size={20} />
          </button>
        </div>

        <div className="relative mb-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={newTag}
              onChange={(e) => {
                setNewTag(e.target.value);
                setShowSuggestions(e.target.value.trim() !== "");
              }}
              onKeyPress={(e) => e.key === "Enter" && handleAddTag()}
              placeholder="Add tag (e.g., GitHub, LinkedIn)"
              className="flex-1 px-3 py-2 bg-background border border-card-hover rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
            />
            <Button onClick={() => handleAddTag()} size="sm">
              <Plus size={16} />
            </Button>
          </div>

          {showSuggestions && filteredSuggestions.length > 0 && (
            <div className="absolute top-full left-0 right-12 mt-1 bg-card border border-card-hover rounded-lg shadow-lg z-10 max-h-32 overflow-y-auto">
              {filteredSuggestions.slice(0, 5).map((tag, index) => (
                <button
                  key={index}
                  onClick={() => handleAddTag(tag)}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-card-hover transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mb-6 min-h-[60px]">
          {localTags.map((tag, index) => (
            <div
              key={index}
              className="flex items-center gap-1 px-3 py-1 bg-brand-blue/10 text-brand-blue rounded-full text-sm"
            >
              {editingIndex === index ? (
                <>
                  <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && saveEdit()}
                    className="w-20 px-1 bg-transparent border-b border-brand-blue focus:outline-none"
                    autoFocus
                  />
                  <button
                    onClick={saveEdit}
                    className="hover:text-brand-blue/80"
                  >
                    <Check size={14} />
                  </button>
                </>
              ) : (
                <>
                  <span>{tag}</span>
                  <button
                    onClick={() => startEdit(index)}
                    className="hover:text-brand-blue/80"
                  >
                    <Edit2 size={12} />
                  </button>
                  <button
                    onClick={() => handleRemoveTag(index)}
                    className="hover:text-brand-blue/80"
                  >
                    <X size={14} />
                  </button>
                </>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-2">
          <Button onClick={onClose} variant="secondary">
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Tags</Button>
        </div>
      </div>
    </div>
  );
};

export default TagManager;
