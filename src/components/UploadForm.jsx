import { useEffect, useState } from "react";
import styles from "./UploadForm.module.css";

const url = "http://10.1.1.15:3001/upload";

const UploadForm = () => {
  const [file, setFile] = useState(null);
  const [folders, setFolders] = useState([]);
  const [selectedFolder, setSelectedFolder] = useState("");
  const [progress, setProgress] = useState(0); // << aqui

  useEffect(() => {
    fetch("http://10.1.1.15:3001/folders")
      .then((r) => r.json())
      .then((data) => setFolders(data))
      .catch((err) => console.error(err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file || !selectedFolder) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", selectedFolder);

    // XMLHttpRequest para pegar progresso
    const xhr = new XMLHttpRequest();
    xhr.open("POST", url);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const percent = Math.round((event.loaded / event.total) * 100);
        setProgress(percent);
      }
    };

    xhr.onload = () => {
      if (xhr.status === 200) {
        setProgress(100);
        setFile(null);
        const input = document.querySelector("input[type=file]");
        if (input) input.value = null;
      } else {
        console.error("Erro no upload:", xhr.responseText);
      }
    };

    xhr.onerror = () => {
      console.error("Erro de rede");
    };

    xhr.send(formData);
  };

  return (
    <div>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type="file"
          name="file"
          className={styles.inputFile}
          onChange={(e) => setFile(e.target.files[0])}
        />

        <select
          className={styles.select}
          value={selectedFolder}
          onChange={(e) => setSelectedFolder(e.target.value)}
        >
          <option value="">-- Selecionar pasta --</option>
          {folders.map((f, i) => (
            <option key={i} value={f}>
              {f}
            </option>
          ))}
        </select>

        <button className={styles.btn}>Enviar</button>

        {/* Progresso */}
        {progress > 0 && progress < 100 && (
          <div className={styles.progress}>Enviando... {progress}%</div>
        )}
        {progress === 100 && (
          <div className={styles.success}>Arquivo enviado com sucesso!</div>
        )}
      </form>
    </div>
  );
};

export default UploadForm;
