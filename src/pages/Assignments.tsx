import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { FileText, Upload, Calendar, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Textarea } from '../components/Textarea';
import { assignments, submissions, courses } from '../mock-data';
import { useAuth } from '../contexts/AuthContext';

export function Assignments() {
  const { courseSlug } = useParams<{ courseSlug: string }>();
  const { user } = useAuth();
  const course = courses.find((c) => c.slug === courseSlug);
  const courseAssignments = assignments.filter((a) => a.courseId === course?.id);
  const [selectedAssignment, setSelectedAssignment] = useState<string | null>(null);
  const [submissionText, setSubmissionText] = useState('');

  const assignment = courseAssignments.find((a) => a.id === selectedAssignment);
  const submission = submissions.find((s) => s.assignmentId === selectedAssignment && s.studentId === user?.id);

  const getStatusBadge = (assignmentId: string) => {
    const sub = submissions.find((s) => s.assignmentId === assignmentId && s.studentId === user?.id);
    if (!sub) return <Badge variant="default">Not Submitted</Badge>;

    switch (sub.status) {
      case 'graded':
        return <Badge variant="success">Graded</Badge>;
      case 'submitted':
        return <Badge variant="info">Submitted</Badge>;
      case 'can_resubmit':
        return <Badge variant="warning">Can Resubmit</Badge>;
      default:
        return <Badge variant="default">Not Submitted</Badge>;
    }
  };

  const handleSubmit = () => {
    console.log('Submit assignment:', submissionText);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Assignments</h1>
          <p className="text-gray-600">{course?.title}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <Card>
              <h2 className="font-bold text-gray-900 mb-4">All Assignments</h2>
              <div className="space-y-2">
                {courseAssignments.map((assignment) => {
                  const isOverdue = new Date(assignment.dueDate) < new Date();
                  return (
                    <button
                      key={assignment.id}
                      onClick={() => setSelectedAssignment(assignment.id)}
                      className={`w-full text-left p-3 rounded-lg border-2 transition-colors ${
                        selectedAssignment === assignment.id
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-medium text-sm text-gray-900 line-clamp-2">
                          {assignment.title}
                        </span>
                        {getStatusBadge(assignment.id)}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Calendar size={14} />
                        <span className={isOverdue ? 'text-red-600' : ''}>
                          Due: {new Date(assignment.dueDate).toLocaleDateString('vi-VN')}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </Card>
          </div>

          <div className="lg:col-span-2">
            {assignment ? (
              <div className="space-y-6">
                <Card>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">{assignment.title}</h2>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar size={16} />
                          <span>Due: {new Date(assignment.dueDate).toLocaleDateString('vi-VN')}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <CheckCircle size={16} />
                          <span>Max Score: {assignment.maxScore}</span>
                        </div>
                      </div>
                    </div>
                    {getStatusBadge(assignment.id)}
                  </div>

                  <div className="mb-6">
                    <h3 className="font-bold text-gray-900 mb-2">Description</h3>
                    <p className="text-gray-700">{assignment.description}</p>
                  </div>

                  <div className="mb-6">
                    <h3 className="font-bold text-gray-900 mb-2">Requirements</h3>
                    <p className="text-gray-700 whitespace-pre-wrap">{assignment.requirements}</p>
                  </div>

                  {assignment.attachments && assignment.attachments.length > 0 && (
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">Attachments</h3>
                      <div className="space-y-2">
                        {assignment.attachments.map((attachment) => (
                          <a
                            key={attachment.id}
                            href={attachment.url}
                            className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50"
                          >
                            <FileText size={20} className="text-gray-400" />
                            <div className="flex-1">
                              <p className="font-medium text-sm text-gray-900">{attachment.name}</p>
                              <p className="text-xs text-gray-500">
                                {(attachment.size / 1024).toFixed(0)} KB
                              </p>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </Card>

                {submission && submission.status === 'graded' && submission.grade ? (
                  <Card>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-bold text-gray-900">Your Grade</h3>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-blue-600">
                          {submission.grade.score}/{submission.grade.maxScore}
                        </div>
                        <div className="text-sm text-gray-600">
                          {Math.round((submission.grade.score / submission.grade.maxScore) * 100)}%
                        </div>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-bold text-gray-900 mb-3">Rubric</h4>
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                                Criterion
                              </th>
                              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                                Score
                              </th>
                              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                                Feedback
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y">
                            {submission.grade.rubric.map((item, index) => (
                              <tr key={index}>
                                <td className="px-4 py-3 text-sm text-gray-900">{item.criterion}</td>
                                <td className="px-4 py-3 text-sm font-medium text-gray-900">
                                  {item.score}/{item.maxScore}
                                </td>
                                <td className="px-4 py-3 text-sm text-gray-600">{item.feedback}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h4 className="font-bold text-gray-900 mb-2">Instructor Feedback</h4>
                      <p className="text-gray-700">{submission.grade.feedback}</p>
                    </div>

                    {submission.grade.allowResubmission && (
                      <div className="mt-4">
                        <Button variant="primary">Resubmit Assignment</Button>
                      </div>
                    )}
                  </Card>
                ) : submission ? (
                  <Card>
                    <div className="flex items-center gap-3 mb-4">
                      <Clock size={24} className="text-blue-600" />
                      <div>
                        <h3 className="font-bold text-gray-900">Submission Received</h3>
                        <p className="text-sm text-gray-600">
                          Submitted on {new Date(submission.submittedAt).toLocaleString('vi-VN')}
                        </p>
                      </div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-gray-700 whitespace-pre-wrap">{submission.content}</p>
                    </div>
                  </Card>
                ) : (
                  <Card>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Submit Assignment</h3>
                    <div className="space-y-4">
                      <Textarea
                        label="Your Submission"
                        rows={8}
                        placeholder="Enter your submission text here..."
                        value={submissionText}
                        onChange={(e) => setSubmissionText(e.target.value)}
                      />
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Upload Files
                        </label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
                          <Upload size={32} className="mx-auto text-gray-400 mb-2" />
                          <p className="text-sm text-gray-600">
                            Click to upload or drag and drop
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            PDF, DOC, DOCX up to 10MB
                          </p>
                        </div>
                      </div>
                      <Button variant="primary" size="lg" fullWidth onClick={handleSubmit}>
                        Submit Assignment
                      </Button>
                    </div>
                  </Card>
                )}
              </div>
            ) : (
              <Card className="text-center py-12">
                <FileText size={48} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No assignment selected</h3>
                <p className="text-gray-600">Select an assignment from the list to view details</p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
