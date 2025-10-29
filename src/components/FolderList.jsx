import { useEffect, useState } from "react";
import styles from "./FolderList.module.css";
import { useFetch } from "../hooks/useFetch";

const url = "http://10.1.1.15:3001/folders";

const FolderList = () => {
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [downloadingFile, setDownloadingFile] = useState(null);
  // const [folders, setFolders] = useState([]);
  // const [files, setFiles] = useState([]);

  //busca pastas
  const {
    data: folders,
    loading: loadingFolders,
    error: errorFolders,
  } = useFetch(url, []);

  // busca os arquivos da pasta selecionada
  const {
    data: files,
    loading: loadingFiles,
    error: errorFiles,
  } = useFetch(
    selectedFolder
      ? `http://10.1.1.15:3001/files/${encodeURIComponent(selectedFolder)}`
      : null,
    [selectedFolder]
  );

  const handleDownload = async (folder, filename) => {
    try {
      setDownloadingFile(filename);
      const url = `http://10.1.1.15:3001/download/${encodeURIComponent(
        folder
      )}/${encodeURIComponent(filename)}`;

      const res = await fetch(url);
      if (!res.ok) throw new Error("Erro ao baixar arquivo");

      const blob = await res.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      console.error(err);
      alert("Falha ao baixar o arquivo.");
    } finally {
      setDownloadingFile(null);
    }
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Executáveis Redsis:</h3>

      {loadingFolders && <p>Carregando pastas...</p>}
      {errorFolders && <p>Erro: {errorFolders}</p>}

      <ul className={styles.folderList}>
        {folders.map((folder, idx) => (
          <li
            key={idx}
            className={styles.folderItem}
            onClick={() => setSelectedFolder(folder)}
          >
            {folder}
          </li>
        ))}
      </ul>
      {selectedFolder && (
        <div>
          <h4 className={styles.subtitle}>Arquivos em {selectedFolder}:</h4>

          {loadingFiles && <p>Carregando arquivos...</p>}
          {errorFiles && <p>Erro: {errorFiles}</p>}

          <ul className={styles.fileList}>
            {files.map((file, idx) => (
              <li key={idx} className={styles.fileItem}>
                <span>{file}</span>
                <div>
                  <button
                    className={styles.downloadBtn}
                    onClick={() => handleDownload(selectedFolder, file)}
                    disabled={downloadingFile === file}
                  >
                    {downloadingFile === file ? (
                      <>
                        <span className={styles.spinner} aria-hidden="true" />
                        Baixando...
                      </>
                    ) : (
                      "Download"
                    )}
                  </button>
                </div>
                <span className={styles.detail} style={{ display: "none" }}>
                  detail
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default FolderList;
