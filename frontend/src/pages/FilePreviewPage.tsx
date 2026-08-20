import { useEffect, useState } from 'react';
import { ArrowLeft, Download, FileText, Loader2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { fileService } from '../services/file.service';
import { errorMessage } from '../services/api';
import type { FileItem } from '../types';

export function FilePreviewPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [file, setFile] = useState<FileItem | null>(null);
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    if (!id) return;
    let objectUrl = '';
    fileService.preview(id).then(result => { objectUrl = result.url; setFile(result.file); setUrl(result.url); }).catch(err => setError(errorMessage(err)));
    return () => { if (objectUrl) URL.revokeObjectURL(objectUrl); };
  }, [id]);
  if (error) return <div className="preview-page"><button className="secondary-button" onClick={() => navigate('/files')}><ArrowLeft size={16} /> Back to files</button><div className="preview-error">{error.includes('404') ? 'This file is no longer available. Please upload it again.' : error}</div></div>;
  if (!file || !url) return <div className="preview-page preview-loading"><Loader2 className="spin" size={22} /> Loading preview...</div>;
  const type = file.mimeType || '';
  const isImage = type.startsWith('image/');
  const isVideo = type.startsWith('video/');
  const isAudio = type.startsWith('audio/');
  const isPdf = type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
  const isText = type.startsWith('text/') || /\.(txt|md|json|csv|log)$/i.test(file.name);
  return <div className="preview-page"><div className="preview-toolbar"><button className="secondary-button" onClick={() => navigate('/files')}><ArrowLeft size={16} /> Back to files</button><div className="preview-title"><FileText size={17} /><strong>{file.name}</strong><span>{type || 'File'}</span></div><button className="primary-button" onClick={() => fileService.download(file.id, file.name)}><Download size={16} /> Download</button></div><div className="preview-canvas">{isImage && <img src={url} alt={file.name} className="preview-image" />}{isPdf && <iframe src={url} title={file.name} className="preview-frame" />}{isVideo && <video src={url} controls className="preview-media" />}{isAudio && <audio src={url} controls className="preview-audio" />}{isText && <iframe src={url} title={file.name} className="preview-frame text-preview" />}{!isImage && !isPdf && !isVideo && !isAudio && !isText && <div className="unsupported-preview"><FileText size={40} /><h2>Preview unavailable</h2><p>This file type cannot be previewed in the browser.</p><button className="primary-button" onClick={() => fileService.download(file.id, file.name)}><Download size={16} /> Download file</button></div>}</div></div>;
}
