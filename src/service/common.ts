export const uploadRemoteFileInfo = async (_: any) => ({})
export const uploadFileToServer = async (_: any) => ({})
export const fetchFileUploadConfig = async () => ({ allowed_file_types: [], allowed_file_extensions: [], allowed_file_upload_methods: [], number_limits: 1, image: { enabled: false, number_limits: 1, transfer_methods: [] }, file_size_limit: 15 })
export const getFileUploadUrl = () => '/api/files/upload'
export const getUploadFileConfig = async () => ({})
export default {}
