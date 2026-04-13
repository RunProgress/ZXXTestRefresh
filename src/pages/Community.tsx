import { useState } from 'react';
import { Users, MessageSquare, Plus, Heart, MessageCircle, ChevronDown } from 'lucide-react';

const Community = () => {
  const [selectedTab, setSelectedTab] = useState('threads');
  const [expandedThread, setExpandedThread] = useState<number | null>(null);

  const threads = [
    {
      id: 1,
      title: 'Tips for learning Japanese kanji',
      author: 'John Doe',
      date: '2 days ago',
      replies: 15,
      likes: 42,
      content: 'I\'ve been struggling with kanji for a while, but I found that using spaced repetition with visual mnemonics really helps. What techniques do you use?',
      comments: [
        {
          id: 1,
          author: 'Jane Smith',
          date: '2 days ago',
          content: 'I use flashcards with example sentences. It helps me remember the context better.',
        },
        {
          id: 2,
          author: 'Mike Johnson',
          date: '1 day ago',
          content: 'Have you tried the WaniKani app? It\'s specifically designed for learning kanji.',
        },
      ],
    },
    {
      id: 2,
      title: 'English pronunciation practice',
      author: 'Sarah Lee',
      date: '3 days ago',
      replies: 8,
      likes: 24,
      content: 'I\'m having trouble with the "th" sound in English. Any tips on how to practice this?',
      comments: [
        {
          id: 1,
          author: 'David Kim',
          date: '3 days ago',
          content: 'Try placing your tongue between your teeth and blowing air out. Start with simple words like "the" and "this".',
        },
      ],
    },
    {
      id: 3,
      title: 'Korean honorifics confusion',
      author: 'Alex Park',
      date: '5 days ago',
      replies: 12,
      likes: 36,
      content: 'I\'m getting confused with Korean honorifics. When should I use formal vs informal speech?',
      comments: [
        {
          id: 1,
          author: 'Min-jun Kim',
          date: '5 days ago',
          content: 'Use formal speech with people older than you or people you don\'t know well. Informal speech is for friends and people younger than you.',
        },
      ],
    },
  ];

  const studyGroups = [
    {
      id: 1,
      name: 'English Conversation Practice',
      members: 45,
      description: 'Practice English conversation with native speakers and other learners.',
    },
    {
      id: 2,
      name: 'Japanese Anime Club',
      members: 32,
      description: 'Learn Japanese through anime and manga discussions.',
    },
    {
      id: 3,
      name: 'Korean Drama Lovers',
      members: 28,
      description: 'Learn Korean while discussing your favorite K-dramas.',
    },
  ];

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center">Community</h1>

        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200 mb-8">
          <button
            onClick={() => setSelectedTab('threads')}
            className={`px-6 py-4 font-medium border-b-2 transition-colors ${selectedTab === 'threads' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}
          >
            Discussion Threads
          </button>
          <button
            onClick={() => setSelectedTab('groups')}
            className={`px-6 py-4 font-medium border-b-2 transition-colors ${selectedTab === 'groups' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}
          >
            Study Groups
          </button>
        </div>

        {/* Discussion Threads */}
        {selectedTab === 'threads' && (
          <div className="space-y-6">
            {threads.map((thread) => (
              <div key={thread.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-semibold">{thread.title}</h3>
                    <span className="text-sm text-gray-500">{thread.date}</span>
                  </div>
                  <p className="text-gray-600 mb-4">{thread.content}</p>
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex items-center space-x-1">
                      <Heart className="h-4 w-4 text-gray-500" />
                      <span className="text-sm text-gray-600">{thread.likes}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MessageCircle className="h-4 w-4 text-gray-500" />
                      <span className="text-sm text-gray-600">{thread.replies}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium">
                      {thread.author.charAt(0)}
                    </div>
                    <span className="text-sm font-medium">{thread.author}</span>
                  </div>
                  
                  {/* Comments */}
                  {expandedThread === thread.id && (
                    <div className="mt-6 space-y-4">
                      {thread.comments.map((comment) => (
                        <div key={comment.id} className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-2 mb-2">
                            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-medium text-xs">
                              {comment.author.charAt(0)}
                            </div>
                            <span className="text-sm font-medium">{comment.author}</span>
                            <span className="text-xs text-gray-500">{comment.date}</span>
                          </div>
                          <p className="text-sm text-gray-600">{comment.content}</p>
                        </div>
                      ))}
                      <div className="mt-4">
                        <textarea
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Write a comment..."
                          rows={3}
                        ></textarea>
                        <button className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors">
                          Post Comment
                        </button>
                      </div>
                    </div>
                  )}
                  
                  <button
                    onClick={() => setExpandedThread(expandedThread === thread.id ? null : thread.id)}
                    className="mt-4 text-blue-600 hover:text-blue-800 flex items-center space-x-1"
                  >
                    <span>{expandedThread === thread.id ? 'Hide' : 'Show'} comments</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${expandedThread === thread.id ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </div>
            ))}
            
            {/* New Thread Button */}
            <div className="text-center">
              <button className="px-6 py-3 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2 mx-auto">
                <Plus className="h-4 w-4" />
                <span>Start New Thread</span>
              </button>
            </div>
          </div>
        )}

        {/* Study Groups */}
        {selectedTab === 'groups' && (
          <div className="space-y-6">
            {studyGroups.map((group) => (
              <div key={group.id} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-semibold">{group.name}</h3>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors">
                    Join Group
                  </button>
                </div>
                <p className="text-gray-600 mb-4">{group.description}</p>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600">{group.members} members</span>
                </div>
              </div>
            ))}
            
            {/* New Group Button */}
            <div className="text-center">
              <button className="px-6 py-3 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2 mx-auto">
                <Plus className="h-4 w-4" />
                <span>Create Study Group</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Community;