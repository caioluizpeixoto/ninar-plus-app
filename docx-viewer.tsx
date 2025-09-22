
"use client";

import { useEffect, useState } from 'react';
import mammoth from 'mammoth';
import { Card, CardContent } from './ui/card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Loader2, AlertTriangle } from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { getStorage, ref, getBytes } from 'firebase/storage';

// A configuração do Firebase seria idealmente carregada de variáveis de ambiente
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);
const storage = getStorage(app);


export function DocxViewer({ fileUrl }: { fileUrl: string }) {
  const [htmlContent, setHtmlContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!fileUrl) {
      setError("Nenhum arquivo especificado.");
      setIsLoading(false);
      return;
    }

    const fetchAndProcessDocx = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const storageRef = ref(storage, fileUrl);
        const arrayBuffer = await getBytes(storageRef);

        const result = await mammoth.convertToHtml({ arrayBuffer });
        setHtmlContent(result.value);
      } catch (err) {
        console.error("Erro ao processar o arquivo .docx:", err);
        setError("Não foi possível carregar o conteúdo do capítulo. Por favor, tente novamente mais tarde.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchAndProcessDocx();
  }, [fileUrl]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-4 text-muted-foreground">Carregando conteúdo...</span>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Erro</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  return (
    <Card>
      <CardContent className="prose dark:prose-invert max-w-none p-6">
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
      </CardContent>
    </Card>
  );
}
